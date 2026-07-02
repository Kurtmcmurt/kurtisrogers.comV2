export function initHeaderSearchPatterns(root: ParentNode): void {
  const toggles = root.querySelectorAll<HTMLButtonElement>(
    ".app-header-search__toggle[aria-controls]",
  );

  for (const toggle of toggles) {
    const panelId = toggle.getAttribute("aria-controls");
    if (!panelId) {
      continue;
    }

    const panel = root.querySelector<HTMLElement>(`#${panelId}`);
    if (!panel) {
      continue;
    }

    const showText = toggle.dataset.textForShow ?? "Show search";
    const hideText = toggle.dataset.textForHide ?? "Hide search";

    const setExpanded = (expanded: boolean) => {
      toggle.setAttribute("aria-expanded", String(expanded));
      toggle.setAttribute("aria-label", expanded ? hideText : showText);
      panel.hidden = !expanded;

      if (expanded) {
        const input = panel.querySelector<HTMLInputElement>("input[type='search']");
        input?.focus();
      }
    };

    toggle.addEventListener("click", () => {
      setExpanded(toggle.getAttribute("aria-expanded") !== "true");
    });
  }
}
