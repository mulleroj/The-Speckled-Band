// Narration is optional. No fetch, parse or playback failure should block reading.
function loadIndex(url) {
  return fetch(url)
    .then(response => response.ok ? response.json() : null)
    .then(data => {
      const byId = new Map();
      const byText = new Map();
      for (const item of data?.items || []) {
        if (!item?.text || !item.audioMomentId || !item.audioPath) continue;
        byId.set(item.audioMomentId, item);
        // Chapter II dialogue IDs and recording IDs use different numbering.
        // Avoid guessing the voice if a future manifest contains identical lines.
        if (item.chapterId === 'ch02') byText.set(item.text, byText.has(item.text) ? null : item);
      }
      return { byId, byText };
    })
    .catch(() => null);
}

const manifest = loadIndex(new URL('../../assets/audio/case01/audio-runtime-manifest.json', import.meta.url));
let ending;
function indexFor(id) {
  // Only requested when the chapter actually renders a post-submission scene.
  if (/^ch05\.s0[345]\./.test(id)) {
    ending ??= loadIndex(new URL('../../assets/audio/case01/ch05/audio-runtime-manifest.json', import.meta.url));
    return ending;
  }
  return manifest;
}

let active = null;

export function stopSceneAudio() {
  if (!active) return;
  const { audio, label } = active;
  active = null;
  label(false);
  audio.onended = audio.onerror = null;
  audio.pause();
  audio.removeAttribute('src');
  audio.load();
}

export async function attachAudioControl(container, text, beforePlay, previewIndex) {
  const id = container.dataset.contentId;
  const index = await (previewIndex ?? indexFor(id));
  if (!index) return;
  const item = /^ch0[1345]\./.test(id) ? index.byId.get(id) : index.byText.get(text);
  if (!item || item.text !== text) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'audio-playback-control';
  button.dataset.audioMomentId = item.audioMomentId;
  const label = playing => {
    button.textContent = playing ? 'Pause audio' : 'Play audio';
    button.setAttribute('aria-label', button.textContent + ': ' + text);
  };
  label(false);
  const status = document.createElement('span');
  status.className = 'audio-playback-status';
  status.hidden = true;
  const unavailable = () => {
    status.setAttribute('role', 'status');
    status.textContent = 'Audio could not be played. The text remains available.';
    status.hidden = false;
  };

  button.addEventListener('click', async () => {
    status.hidden = true;
    beforePlay?.();
    if (active?.button !== button) {
      stopSceneAudio();
      let audio;
      try { audio = new Audio(item.audioPath); } catch { unavailable(); return; }
      audio.preload = 'none';
      audio.dataset.audioMomentId = item.audioMomentId;
      active = { audio, button, label };
      audio.onended = () => { if (active?.audio === audio) stopSceneAudio(); };
      audio.onerror = () => {
        if (active?.audio !== audio) return;
        stopSceneAudio();
        unavailable();
      };
    } else if (!active.audio.paused) {
      active.attempt = null;
      active.audio.pause();
      label(false);
      return;
    }
    const { audio } = active;
    const attempt = Symbol();
    active.attempt = attempt;
    try {
      await audio.play();
      if (active?.attempt === attempt) label(true);
    } catch {
      if (active?.attempt !== attempt) return;
      stopSceneAudio();
      unavailable();
    }
  });
  container.append(button, status);
}

window.addEventListener('pagehide', stopSceneAudio);
