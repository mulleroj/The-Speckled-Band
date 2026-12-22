const chapter = document.documentElement.dataset.chapter || 'IV';
const { loadReview, choiceKey, previewPath } = chapter === 'I'
  ? await import('../src/audio/ch01.js')
  : chapter === 'V'
  ? await import('../src/audio/ch05-review.js')
  : await import('../src/audio/ch04-review.js');

const $ = id => document.getElementById(id);
let storage;
function storageError() {
  $('notice').textContent = 'Uložení v prohlížeči se nezdařilo. Před odchodem si zkopíruj kód voleb.';
  storage = null;
}
try {
  storage = window.localStorage;
  storage.getItem(choiceKey('test'));
} catch { storageError(); }

try {
  start(await loadReview(storage));
} catch (error) {
  console.error(error);
  $('notice').textContent = 'Nahrávky se nepodařilo načíst. Otevři stránku přes místní server projektu.';
}

function start(scenes) {
  const full = scenes.flatMap(scene => scene.lines);
  const rows = full.filter(line => !line.fixed);
  const select = $('scene');
  let active;
  let current = 0;
  document.querySelector('header').style.setProperty('--art', 'url(' + scenes[0].art.src + ')');
  scenes.forEach((s,i) => select.add(new Option((i+1) + ' · ' + s.title,i)));
  function update() {
    const count = rows.filter(line => line.choice).length;
    $('progress').textContent = 'Vybráno ' + count + ' / ' + rows.length;
    $('meter').value = count;
    $('next').disabled = $('fill').disabled = count === rows.length;
    $('code').value = chapter + ' ' + scenes.map(s => s.lines.filter(l => !l.fixed).map(l => l.choice || '-').join('')).join(' ');
    $('copyStatus').textContent = '';
  }
  function save(line, choice) {
    line.choice = choice;
    try {
      if (choice) storage?.setItem(choiceKey(line.id),choice);
      else storage?.removeItem(choiceKey(line.id));
    } catch { storageError(); }
  }
  function stop(message = '') {
    if (active) {
      active.onended = active.onerror = null;
      active.pause();
      active.removeAttribute('src');
      active.load();
      active = null;
    }
    document.querySelectorAll('.playing').forEach(el => el.classList.remove('playing'));
    $('stop').disabled = true;
    $('status').textContent = message;
  }
  function play(list, variant) {
    stop();
    const queue = list.filter(line => variant || previewPath(line));
    if (!queue.length) return stop('Všechny repliky mají volbu X.');
    function advance(i) {
      const line = queue[i];
      if (!line) return stop('Dohráno.');
      const scene = scenes.findIndex(s => s.lines.some(block => block.id === line.id));
      if (current !== scene) render(scene);
      const take = line.fixed ? null : variant || line.choice || line.recommended;
      const audio = new Audio(variant ? line.paths[variant] : previewPath(line));
      active = audio;
      $('stop').disabled = false;
      const speaker = line.speaker === 'Narrator' ? 'Watson · vypravěč' : line.speaker;
      $('status').textContent = speaker + (line.fixed ? ' · schváleno' : ' · ' + line.number + ' · ' + take) + (variant ? '' : ' — ' + line.text);
      const card = $(line.id);
      card?.classList.add('playing');
      card?.querySelector('[data-play="' + take + '"]')?.classList.add('playing');
      const fail = () => { if (active === audio) stop('Zvuk se nepodařilo přehrát. Zkus spustit repliku znovu.'); };
      audio.onerror = fail;
      audio.onended = () => {
        if (active !== audio) return;
        stop();
        advance(i + 1);
      };
      audio.play().catch(fail);
    }
    advance(0);
  }
  function render(index) {
    current = select.selectedIndex = index;
    $('prev').disabled = index === 0;
    $('forward').disabled = index === scenes.length - 1;
    $('cards').replaceChildren();
    for (const line of scenes[index].lines) {
      if (line.fixed) continue;
      const card = document.createElement('article');
      card.id = line.id;
      card.tabIndex = -1;
      card.setAttribute('aria-label','Replika ' + line.number);
      card.innerHTML = `<div class="row between"><b></b><span></span></div>
        <blockquote lang="en"></blockquote>
        <div class="row between">
          <div class="row"><button data-play="A">▶ A</button><button data-play="B">▶ B</button></div>
          <div class="row"><button data-pick="A">Volím A</button><button data-pick="B">Volím B</button><button data-pick="X">X · Ani jedna</button></div>
        </div>`;
      card.querySelector('b').textContent = String(line.number).padStart(2,'0') + '  /  ' +
        (line.speaker === 'Narrator' ? 'Watson · vypravěč' : line.speaker);
      card.querySelector('span').textContent = chapter === 'I'
        ? ({questions:'Watson se ptá',ready:'Watson je připraven'}[line.branch] || '')
        : 'Doporučuji ' + line.recommended;
      card.querySelector('blockquote').textContent = line.text;
      for (const btn of card.querySelectorAll('[data-play]')) {
        btn.setAttribute('aria-label','Přehrát ' + btn.dataset.play + ', replika ' + line.number);
        btn.onclick = () => play([line],btn.dataset.play);
      }
      const picks = card.querySelectorAll('[data-pick]');
      const refresh = () => picks.forEach(btn => btn.setAttribute('aria-pressed',String(line.choice === btn.dataset.pick)));
      for (const btn of picks) {
        btn.onclick = () => {
          stop();
          save(line, line.choice === btn.dataset.pick ? '' : btn.dataset.pick);
          refresh();
          update();
        };
      }
      refresh();
      $('cards').append(card);
    }
  }
  function jump(index) {
    stop();
    render(index);
    select.focus();
    select.scrollIntoView({block:'start'});
  }
  select.onchange = () => { stop(); render(select.selectedIndex); };
  $('next').onclick = () => {
    const order = scenes.slice(current).concat(scenes.slice(0,current));
    const line = order.flatMap(s => s.lines).find(l => !l.fixed && !l.choice);
    jump(scenes.findIndex(s => s.lines.includes(line)));
    $(line.id).focus();
    $(line.id).scrollIntoView({block:'center'});
  };
  $('prev').onclick = () => jump(current - 1);
  $('forward').onclick = () => jump(current + 1);
  $('listen').onclick = () => play(scenes[current].lines);
  $('all').onclick = () => play(full);
  if (rows.every(line => line.confirmed)) {
    $('confirmed').hidden = false;
    $('confirmed').onclick = () => play(full.map(line => ({...line, fixed:line.fixed || line.confirmed})));
  }
  $('stop').onclick = () => stop('Zastaveno.');
  $('fill').onclick = () => {
    stop();
    for (const line of rows) if (!line.choice) save(line,line.recommended);
    render(current);
    update();
    $('copyStatus').textContent = 'Prázdné volby jsou doplněné. Každou můžeš ještě změnit.';
  };
  $('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText($('code').value);
      $('copyStatus').textContent = 'Zkopírováno. Kód můžeš vložit do chatu.';
    } catch {
      $('code').select();
      $('copyStatus').textContent = 'Označený kód zkopíruj ručně.';
    }
  };
  window.addEventListener('pagehide',() => stop());
  render(0);
  update();
  $('workspace').hidden = false;
}
