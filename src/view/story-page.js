// The static opening and the later chapters share one spread from index.html.
// Chapter controllers supply their own story, actions and source-approved artwork.
export function storyPage(root, chapterTitle) {
  const page = root.querySelector('template').content;
  const find = id => page.getElementById(id);
  const fill = find('progress');
  const visual = find('visualStage');
  visual.className = 'scene art-approved ch03-production__visual';
  visual.removeAttribute('aria-label');
  const stage = visual.querySelector('.stage-art');
  stage.replaceChildren();
  const number = find('stageIndex');
  const place = find('stageClock');
  const eyebrow = find('stageEyebrow');
  const subtitle = find('stageSubtitle');
  const heading = document.createElement('h2');
  heading.id = 'stageTitle';
  heading.tabIndex = -1;
  find('stageTitle').replaceWith(heading);
  const panel = find('storyPanel');
  panel.classList.add('ch03-production__panel');
  const progress = find('panelOverline');
  progress.tabIndex = -1;
  const title = document.createElement('h1');
  title.className = 'panel-title';
  title.textContent = chapterTitle;
  find('panelTitle').replaceWith(title);
  const story = find('storyCopy');
  story.classList.add('story-copy');
  story.replaceChildren();
  const footnote = find('panelFootnote');
  panel.replaceChildren(progress.parentElement);
  root.replaceChildren(page);

  function caption(sceneTitle, location, label, line) {
    number.textContent = progress.textContent;
    heading.textContent = sceneTitle;
    place.textContent = location;
    eyebrow.textContent = label;
    subtitle.textContent = line;
  }
  return {fill,stage,heading,panel,progress,story,footnote,caption};
}
