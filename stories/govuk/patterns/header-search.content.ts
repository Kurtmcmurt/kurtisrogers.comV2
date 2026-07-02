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

function renderNavigationLinks(activeItem?: string): string {
  return NAV_ITEMS.map((item) => {
    const isActive = item.key === activeItem;
    const activeClass = isActive ? " app-header-search__menu-link--active" : "";
    const current = isActive ? ' aria-current="page"' : "";

    return `<li class="app-header-search__menu-item">
      <a class="app-header-search__menu-link${activeClass}" href="${item.href}"${current}>${item.text}</a>
    </li>`;
  }).join("\n");
}

export function headerSearchPatternStyles(): string {
  return `<style>
    .app-header-search__masthead {
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      align-items: stretch;
      justify-content: space-between;
    }

    .app-header-search .govuk-header__logo {
      flex: 0 1 auto;
      min-width: 0;
      padding-top: 0.75rem;
      padding-bottom: 0.75rem;
    }

    .app-header-search__nav {
      flex: 0 0 auto;
      margin-left: auto;
    }

    .app-header-search__nav-list {
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      align-items: stretch;
      margin: 0;
      padding: 0;
      list-style: none;
      height: 100%;
    }

    .app-header-search__nav-item {
      display: flex;
      align-items: stretch;
    }

    .app-header-search__nav-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      min-height: 3.5rem;
      padding: 0.75rem 1.25rem;
      border: 0;
      border-left: 1px solid rgba(255, 255, 255, 0.4);
      background: transparent;
      color: #ffffff;
      font: inherit;
      font-size: 1.1875rem;
      font-weight: 700;
      line-height: 1.25;
      cursor: pointer;
      white-space: nowrap;
    }

    .app-header-search__nav-button:hover {
      text-decoration: underline;
    }

    .app-header-search__search-label {
      display: none;
    }

    @media (min-width: 40.0625em) {
      .app-header-search__search-label {
        display: inline;
      }
    }

    .app-header-search__search-form--desktop {
      display: none;
      align-items: center;
      padding: 0.75rem 0 0.75rem 1.25rem;
      border-left: 1px solid rgba(255, 255, 255, 0.4);
    }

    .app-header-search--inline .app-header-search__search-form--desktop {
      display: none;
    }

    @media (min-width: 40.0625em) {
      .app-header-search--inline .app-header-search__search-form--desktop {
        display: flex;
      }

      .app-header-search--inline .app-header-search__search-toggle {
        display: none;
      }
    }

    .app-header-search__form {
      margin: 0;
      width: 100%;
    }

    .app-header-search__search-form--desktop .app-header-search__form {
      min-width: 14rem;
    }

    .app-header-search__controls {
      display: flex;
      gap: 0;
      width: 100%;
    }

    .app-header-search__search-form--desktop .app-header-search__controls {
      flex-direction: row;
      align-items: stretch;
    }

    .app-header-search__search-form--desktop .app-header-search__input {
      margin-bottom: 0;
      border-right: 0;
      flex: 1 1 auto;
      min-width: 8rem;
      width: auto;
    }

    .app-header-search__search-form--desktop .app-header-search__button {
      margin-bottom: 0;
      flex: 0 0 auto;
      width: auto;
      white-space: nowrap;
    }

    .app-header-search__panel .app-header-search__controls {
      flex-direction: column;
      align-items: stretch;
      gap: 0.625rem;
      max-width: 38rem;
    }

    @media (min-width: 40.0625em) {
      .app-header-search__panel .app-header-search__controls {
        flex-direction: row;
        align-items: stretch;
        gap: 0;
      }
    }

    .app-header-search__panel .app-header-search__input {
      margin-bottom: 0;
      width: 100%;
      flex: none;
      box-sizing: border-box;
    }

    @media (min-width: 40.0625em) {
      .app-header-search__panel .app-header-search__input {
        flex: 1 1 auto;
        width: auto;
        min-width: 12rem;
        border-right: 0;
      }
    }

    .app-header-search__panel .app-header-search__button {
      margin-bottom: 0;
      width: 100%;
      flex: none;
      box-sizing: border-box;
    }

    @media (min-width: 40.0625em) {
      .app-header-search__panel .app-header-search__button {
        width: auto;
        flex: 0 0 auto;
        white-space: nowrap;
      }
    }

    .app-header-search__menu-panel,
    .app-header-search__panel {
      background: #ffffff;
      color: #0b0c0c;
      border-top: 1px solid #ffffff;
    }

    .app-header-search__menu-panel {
      padding: 1rem 0;
    }

    .app-header-search__menu-list {
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .app-header-search__menu-item + .app-header-search__menu-item {
      margin-top: 0.75rem;
    }

    @media (min-width: 40.0625em) {
      .app-header-search__menu-panel .app-header-search__menu-list {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.75rem 1.5rem;
      }

      .app-header-search__menu-item + .app-header-search__menu-item {
        margin-top: 0;
      }
    }

    .app-header-search__menu-link {
      color: #1d70b8;
      font-weight: 700;
      text-decoration: none;
    }

    .app-header-search__menu-link:hover {
      text-decoration: underline;
    }

    .app-header-search__menu-link--active {
      text-decoration: underline;
      text-decoration-thickness: max(3px, 0.1875rem);
      text-underline-offset: 0.1578em;
    }

    .app-header-search__panel {
      padding: 1.5rem 0;
    }

    .app-header-search__panel .govuk-label {
      margin-bottom: 0.5rem;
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
  compact?: boolean;
}): string {
  const action = options.action ?? "#";
  const label = options.showLabel
    ? `<label class="govuk-label govuk-label--m" for="${options.id}">Search ${options.serviceName}</label>`
    : `<label class="govuk-label govuk-visually-hidden" for="${options.id}">Search ${options.serviceName}</label>`;

  return `<form class="app-header-search__form" role="search" aria-label="Search ${options.serviceName}" action="${action}" method="get">
    ${options.compact ? "" : label}
    <div class="app-header-search__controls">
      <input class="govuk-input app-header-search__input" id="${options.id}" name="q" type="search" placeholder="Search ${options.serviceName}" autocomplete="off">
      <button class="govuk-button app-header-search__button" type="submit" data-module="govuk-button">Search</button>
    </div>
  </form>`;
}

function renderMenuPanel(activeItem?: string): string {
  return `<div class="app-header-search__menu-panel" id="header-menu-panel" hidden>
    <div class="govuk-width-container">
      <nav aria-label="Main navigation">
        <ul class="app-header-search__menu-list">
          ${renderNavigationLinks(activeItem)}
        </ul>
      </nav>
    </div>
  </div>`;
}

function renderSearchPanel(serviceName: string): string {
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
  const modifierClass =
    options.variant === "inline" ? " app-header-search--inline" : "";
  const desktopInlineSearch =
    options.variant === "inline"
      ? `<li class="app-header-search__nav-item app-header-search__search-form--desktop">
      ${renderServiceSearchForm({
        id: "service-search-inline",
        serviceName: SERVICE_NAME,
        compact: true,
      })}
    </li>`
      : "";

  const serviceNameBand = options.showServiceName
    ? renderServiceNameBand(SERVICE_NAME)
    : "";

  return `<div class="govuk-header app-header-search${modifierClass}">
  <div class="govuk-header__container govuk-width-container">
    <div class="app-header-search__masthead">
      ${renderHeaderLogo()}
      <nav class="app-header-search__nav" aria-label="Header tools">
        <ul class="app-header-search__nav-list">
          <li class="app-header-search__nav-item">
            <button type="button" class="app-header-search__nav-button app-header-search__menu-toggle" aria-controls="header-menu-panel" aria-expanded="false" data-text-for-show="Show menu" data-text-for-hide="Hide menu">
              Menu
            </button>
          </li>
          ${desktopInlineSearch}
          <li class="app-header-search__nav-item">
            <button type="button" class="app-header-search__nav-button app-header-search__search-toggle" aria-controls="header-search-panel" aria-expanded="false" data-text-for-show="Show search" data-text-for-hide="Hide search">
              <span class="govuk-visually-hidden">Search ${SERVICE_NAME}</span>
              ${SEARCH_ICON}
              <span class="app-header-search__search-label" aria-hidden="true">Search</span>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  </div>
  ${renderMenuPanel(options.activeItem)}
  ${renderSearchPanel(SERVICE_NAME)}
  ${serviceNameBand}
</div>`;
}
