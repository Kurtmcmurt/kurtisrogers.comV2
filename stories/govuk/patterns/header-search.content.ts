import { renderHeader } from "./helpers.js";

const SEARCH_ICON = `<svg class="app-header-search__icon" width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><circle cx="12.0161" cy="11.0161" r="8.51613" stroke="currentColor" stroke-width="3"></circle><line x1="17.8668" y1="17.3587" x2="26.4475" y2="25.9393" stroke="currentColor" stroke-width="3"></line></svg>`;

export const SERVICE_NAME = "Example service";

const NAV_ITEMS = [
  { text: "Home", href: "#", key: "home" },
  { text: "Section 1", href: "#/section-1", key: "section-1" },
  { text: "Section 2", href: "#/section-2", key: "section-2" },
  { text: "Section 3", href: "#/section-3", key: "section-3" },
] as const;

function renderHeaderLogo(): string {
  const header = renderHeader();
  const match = header.match(/<div class="govuk-header__logo">[\s\S]*?<\/div>/);
  if (!match) {
    throw new Error("Could not extract GOV.UK header logo markup");
  }
  return match[0];
}

function renderNavigationMenu(activeItem?: string): string {
  const items = NAV_ITEMS.map((item) => {
    const isActive = item.key === activeItem;
    const activeClass = isActive ? " app-header-search__menu-item--active" : "";
    const current = isActive ? ' aria-current="page"' : "";

    return `<li class="app-header-search__menu-item${activeClass}">
      <a class="app-header-search__menu-link" href="${item.href}"${current}>${item.text}</a>
    </li>`;
  }).join("\n");

  return `<nav class="app-header-search__menu" aria-label="Main navigation">
    <ul class="app-header-search__menu-list">
      ${items}
    </ul>
  </nav>`;
}

export function headerSearchPatternStyles(): string {
  return `<style>
    .app-header-search__masthead {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .app-header-search__toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1.5rem;
      margin-left: auto;
    }

    .app-header-search__menu-list {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .app-header-search__menu-item {
      margin: 0;
    }

    @media (min-width: 40.0625em) {
      .app-header-search__menu-item:not(:last-child) {
        margin-right: 1.5rem;
      }
    }

    .app-header-search__menu-link {
      display: inline-block;
      padding: 0.75rem 0;
      color: #ffffff;
      font-weight: 700;
      text-decoration: none;
    }

    .app-header-search__menu-link:hover {
      text-decoration: underline;
    }

    .app-header-search__menu-item--active .app-header-search__menu-link {
      text-decoration: underline;
      text-decoration-thickness: max(3px, 0.1875rem);
      text-underline-offset: 0.1578em;
    }

    .app-header-search__search {
      display: flex;
      align-items: center;
    }

    .app-header-search__form {
      margin: 0;
      min-width: min(100%, 18rem);
    }

    .app-header-search__controls {
      display: flex;
      gap: 0;
      width: 100%;
    }

    .app-header-search__input {
      margin-bottom: 0;
      border-right: 0;
      flex: 1 1 auto;
    }

    .app-header-search__button {
      margin-bottom: 0;
      flex: 0 0 auto;
      white-space: nowrap;
    }

    .app-header-search__toggle {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 0;
      border: 0;
      background: transparent;
      color: #ffffff;
      font: inherit;
      font-weight: 700;
      cursor: pointer;
    }

    .app-header-search__toggle:hover {
      text-decoration: underline;
    }

    .app-header-search__panel {
      padding: 1.5rem 0;
      background: #ffffff;
      color: #0b0c0c;
      border-top: 1px solid #ffffff;
    }

    .app-header-search__panel .govuk-label {
      margin-bottom: 0.5rem;
    }

    .app-header-search__panel .app-header-search__controls {
      max-width: 38rem;
    }

    .app-header-search__service-name {
      padding: 0.75rem 0;
      border-bottom: 1px solid #b1b4b6;
      background: #f3f2f1;
    }
  </style>`;
}

export function renderServiceSearchForm(options: {
  id: string;
  serviceName: string;
  action?: string;
  showLabel?: boolean;
}): string {
  const action = options.action ?? "#";
  const label = options.showLabel
    ? `<label class="govuk-label govuk-label--m" for="${options.id}">Search ${options.serviceName}</label>`
    : `<label class="govuk-label govuk-visually-hidden" for="${options.id}">Search ${options.serviceName}</label>`;

  return `<form class="app-header-search__form" role="search" aria-label="Search ${options.serviceName}" action="${action}" method="get">
    ${label}
    <div class="app-header-search__controls">
      <input class="govuk-input app-header-search__input" id="${options.id}" name="q" type="search" placeholder="Search ${options.serviceName}" autocomplete="off">
      <button class="govuk-button app-header-search__button" type="submit" data-module="govuk-button">Search</button>
    </div>
  </form>`;
}

function renderExpandableSearchToggle(serviceName: string): string {
  return `<button type="button" class="app-header-search__toggle" aria-controls="header-search-panel" aria-expanded="false" data-text-for-show="Show search" data-text-for-hide="Hide search">
    <span class="govuk-visually-hidden">Search ${serviceName}</span>
    ${SEARCH_ICON}
    <span aria-hidden="true">Search</span>
  </button>`;
}

function renderExpandableSearchPanel(serviceName: string): string {
  return `<div class="app-header-search__panel" id="header-search-panel" hidden>
    <div class="govuk-width-container">
      ${renderServiceSearchForm({
        id: "service-search-expandable",
        serviceName,
        showLabel: true,
      })}
    </div>
  </div>`;
}

function renderServiceNameBand(serviceName: string): string {
  return `<div class="app-header-search__service-name">
    <div class="govuk-width-container">
      <a class="govuk-link govuk-link--no-visited-state" href="#">${serviceName}</a>
    </div>
  </div>`;
}

export function renderHeaderSearchMasthead(options: {
  activeItem?: string;
  variant: "inline" | "expandable";
  showServiceName?: boolean;
}): string {
  const searchMarkup =
    options.variant === "inline"
      ? renderServiceSearchForm({
          id: "service-search-inline",
          serviceName: SERVICE_NAME,
        })
      : renderExpandableSearchToggle(SERVICE_NAME);

  const expandablePanel =
    options.variant === "expandable"
      ? renderExpandableSearchPanel(SERVICE_NAME)
      : "";

  const serviceNameBand = options.showServiceName
    ? renderServiceNameBand(SERVICE_NAME)
    : "";

  return `<div class="govuk-header app-header-search">
  <div class="govuk-header__container govuk-width-container">
    <div class="app-header-search__masthead">
      ${renderHeaderLogo()}
      <div class="app-header-search__toolbar">
        ${renderNavigationMenu(options.activeItem)}
        <div class="app-header-search__search">
          ${searchMarkup}
        </div>
      </div>
    </div>
  </div>
  ${expandablePanel}
  ${serviceNameBand}
</div>`;
}
