function initHeaderPanelToggle(
  root: ParentNode,
  selector: string,
  options?: { focusSelector?: string },
): void {
  const toggles = root.querySelectorAll<HTMLButtonElement>(selector);

  for (const toggle of toggles) {
    const panelId = toggle.getAttribute("aria-controls");
    if (!panelId) {
      continue;
    }

    const panel = root.querySelector<HTMLElement>(`#${panelId}`);
    if (!panel) {
      continue;
    }

    const showText = toggle.dataset.textForShow ?? "Show";
    const hideText = toggle.dataset.textForHide ?? "Hide";

    const setExpanded = (expanded: boolean) => {
      toggle.setAttribute("aria-expanded", String(expanded));
      toggle.setAttribute("aria-label", expanded ? hideText : showText);
      panel.hidden = !expanded;

      if (expanded && options?.focusSelector) {
        const focusTarget = panel.querySelector<HTMLElement>(options.focusSelector);
        focusTarget?.focus();
      }
    };

    toggle.addEventListener("click", () => {
      const willExpand = toggle.getAttribute("aria-expanded") !== "true";

      if (willExpand) {
        const otherToggles = root.querySelectorAll<HTMLButtonElement>(
          `${selector}[aria-expanded="true"]`,
        );
        for (const otherToggle of otherToggles) {
          if (otherToggle === toggle) {
            continue;
          }
          const otherPanelId = otherToggle.getAttribute("aria-controls");
          const otherPanel = otherPanelId
            ? root.querySelector<HTMLElement>(`#${otherPanelId}`)
            : null;
          otherToggle.setAttribute("aria-expanded", "false");
          otherToggle.setAttribute("aria-label", otherToggle.dataset.textForShow ?? "Show");
          if (otherPanel) {
            otherPanel.hidden = true;
          }
        }
      }

      setExpanded(willExpand);
    });
  }
}

export function initHeaderSearchPatterns(root: ParentNode): void {
  initHeaderPanelToggle(root, ".app-header-search__menu-toggle");
  initHeaderPanelToggle(root, ".app-header-search__search-toggle", {
    focusSelector: "input[type='search']",
  });
}
