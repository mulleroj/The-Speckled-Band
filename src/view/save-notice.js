// Keep the warning outside the part of the scene replaced on each turn.
export function createSaveNotice(anchor, retry) {
  const notice = document.createElement('div');
  notice.className = 'instruction save-notice';
  notice.hidden = true;
  const message = document.createElement('span');
  message.setAttribute('role', 'status');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'mini-btn';
  button.textContent = 'Try saving again';
  notice.append(message, ' ', button);
  anchor.after(notice);
  const update = ok => {
    notice.hidden = ok;
    message.textContent = ok ? '' : 'Your progress is only in this tab. Try saving again before you leave or reload.';
    return ok;
  };
  button.addEventListener('click', () => {
    if (retry()) anchor.focus();
  });
  return update;
}
