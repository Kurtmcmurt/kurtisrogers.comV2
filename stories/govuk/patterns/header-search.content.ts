const SEARCH_ICON = `<svg class="app-header-search__icon" width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><circle cx="12.0161" cy="11.0161" r="8.51613" stroke="currentColor" stroke-width="3"></circle><line x1="17.8668" y1="17.3587" x2="26.4475" y2="25.9393" stroke="currentColor" stroke-width="3"></line></svg>`;

export const SERVICE_NAME = "Example service";

export function headerSearchPatternStyles(): string {
  return `<style>
    .app-header-search__item--inline {
      display: flex;
      align-items: center;
      width: 100%;
    }

    @media (min-width: 40.0625em) {
      .app-header-search__item--inline {
        width: auto;
        margin-left: auto;
      }
    }

    .app-header-search__form {
      margin: 0;
      width: 100%;
    }

    @media (min-width: 40.0625em) {
      .app-header-search__form--inline {
        min-width: 18rem;
      }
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
      padding: 0;
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }

    .app-header-search__toggle:hover {
      text-decoration: underline;
    }

    .app-header-search__panel {
      width: 100%;
      padding: 1rem 0 1.25rem;
      border-top: 1px solid #b1b4b6;
    }

    .app-header-search__panel .govuk-label {
      margin-bottom: 0.5rem;
    }

    .app-header-search__panel .app-header-search__controls {
      max-width: 38rem;
    }
  </style>`;
}

export function renderServiceSearchForm(options: {
  id: string;
  serviceName: string;
  action?: string;
  showLabel?: boolean;
  inline?: boolean;
}): string {
  const action = options.action ?? "#";
  const label = options.showLabel
    ? `<label class="govuk-label govuk-label--m" for="${options.id}">Search ${options.serviceName}</label>`
    : `<label class="govuk-label govuk-visually-hidden" for="${options.id}">Search ${options.serviceName}</label>`;

  return `<form class="app-header-search__form${options.inline ? " app-header-search__form--inline" : ""}" role="search" aria-label="Search ${options.serviceName}" action="${action}" method="get">
    ${label}
    <div class="app-header-search__controls">
      <input class="govuk-input app-header-search__input" id="${options.id}" name="q" type="search" placeholder="Search ${options.serviceName}" autocomplete="off">
      <button class="govuk-button app-header-search__button" type="submit" data-module="govuk-button">Search</button>
    </div>
  </form>`;
}

export function renderInlineSearchItem(serviceName: string): string {
  return `<li class="govuk-service-navigation__item app-header-search__item app-header-search__item--inline">
    ${renderServiceSearchForm({
      id: "service-search-inline",
      serviceName,
      inline: true,
    })}
  </li>`;
}

export function renderExpandableSearchToggle(serviceName: string): string {
  return `<li class="govuk-service-navigation__item app-header-search__item app-header-search__item--toggle">
    <button type="button" class="app-header-search__toggle govuk-service-navigation__link" aria-controls="header-search-panel" aria-expanded="false" data-text-for-show="Show search" data-text-for-hide="Hide search">
      <span class="govuk-visually-hidden">Search ${serviceName}</span>
      ${SEARCH_ICON}
      <span aria-hidden="true">Search</span>
    </button>
  </li>`;
}

export function renderExpandableSearchPanel(serviceName: string): string {
  return `<div class="app-header-search__panel" id="header-search-panel" hidden>
    ${renderServiceSearchForm({
      id: "service-search-expandable",
      serviceName,
      showLabel: true,
    })}
  </div>`;
}
