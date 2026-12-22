export function renderTeacherNote(container, enabled, text, explanation) {
  container.replaceChildren();
  if (enabled && text) {
    const label = document.createElement('b'); label.textContent = 'TEACHER MODE · ';
    container.append(label, document.createTextNode(text));
    if (explanation) {
      const toggle = document.createElement('button');
      const detail = document.createElement('div');
      toggle.type = 'button';
      function display(open) {
        toggle.textContent = open ? 'Hide teaching notes' : 'Show teaching notes';
        toggle.setAttribute('aria-expanded', String(open));
        detail.hidden = !open;
        detail.textContent = open ? explanation : '';
      }
      display(false);
      toggle.onclick = () => display(detail.hidden);
      container.append(' ', toggle, detail);
    }
  }
  container.hidden = !(enabled && text);
}
