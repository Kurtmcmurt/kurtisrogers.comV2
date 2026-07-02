const HEADER_TOGGLE_SELECTOR =
  ".app-header-search__menu-toggle, .app-header-search__search-toggle";

function closeHeaderPanels(
  root: ParentNode,
  except?: HTMLButtonElement,
): void {
  const toggles = root.querySelectorAll<HTMLButtonElement>(HEADER_TOGGLE_SELECTOR);

  for (const toggle of toggles) {
    if (toggle === except) {
      continue;
    }

    const panelId = toggle.getAttribute("aria-controls");
    const panel = panelId
      ? root.querySelector<HTMLElement>(`#${panelId}`)
      : null;

    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", toggle.dataset.textForShow ?? "Show");

    if (panel) {
      panel.hidden = true;
    }
  }
}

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
        closeHeaderPanels(root, toggle);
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
