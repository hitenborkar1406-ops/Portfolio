// Automatic activation for horizontal tab lists. Native buttons handle Enter and Space.
export function navigateTabs(event) {
  const { key, currentTarget, target } = event;
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key)) return;
  const tabs = Array.from(currentTarget.querySelectorAll('[role="tab"]:not(:disabled)'));
  const current = tabs.indexOf(target);
  if (current === -1) return;
  event.preventDefault();
  const step = key === 'ArrowRight' ? 1 : -1;
  const next = key === 'Home' ? 0 : key === 'End' ? tabs.length - 1 :
    (current + step + tabs.length) % tabs.length;
  tabs[next].focus();
  tabs[next].click();
}
