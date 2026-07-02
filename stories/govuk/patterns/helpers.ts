import headerFixtures from "govuk-frontend/components/header/fixtures.json";
import phaseBannerFixtures from "govuk-frontend/components/phase-banner/fixtures.json";
import serviceNavigationFixtures from "govuk-frontend/components/service-navigation/fixtures.json";
import skipLinkFixtures from "govuk-frontend/components/skip-link/fixtures.json";

export interface GovukFixtureFile {
  fixtures: { name: string; html?: string }[];
}

export function fixtureHtml(file: GovukFixtureFile, name: string): string {
  const fixture = file.fixtures.find((item) => item.name === name);
  if (!fixture?.html) {
    throw new Error(`Fixture not found: ${name}`);
  }
  return fixture.html;
}

export function renderHeader(): string {
  return fixtureHtml(headerFixtures, "default").replace('href="//gov.uk"', 'href="#"');
}

export function renderSkipLink(): string {
  return fixtureHtml(skipLinkFixtures, "default").replace(
    "#test-target-element",
    "#main-content",
  );
}

export function renderPhaseBanner(): string {
  return fixtureHtml(phaseBannerFixtures, "default");
}

export function renderBaseServiceNavigation(options: {
  activeItem?: number;
  inverse?: boolean;
  navigationLabel?: string;
}): string {
  let html = fixtureHtml(
    serviceNavigationFixtures,
    options.inverse ? "inverse" : "with service name and navigation",
  );

  if (options.navigationLabel) {
    html = html.replace('aria-label="Menu"', `aria-label="${options.navigationLabel}"`);
  }

  if (options.activeItem !== undefined) {
    const itemNumber = options.activeItem;
    html = html.replace(
      `href="#/${itemNumber}" aria-current="true"`,
      `href="#/${itemNumber}"`,
    );
    html = html.replace(
      `href="#/${itemNumber}"`,
      `href="#/${itemNumber}" aria-current="true"`,
    );

    for (let index = 1; index <= 4; index += 1) {
      const activeClass =
        'class="govuk-service-navigation__item govuk-service-navigation__item--active"';
      const defaultClass = 'class="govuk-service-navigation__item"';

      if (index === itemNumber) {
        html = html.replace(defaultClass, activeClass);
      } else {
        html = html.replace(activeClass, defaultClass);
      }
    }
  }

  return html;
}

export function injectServiceNavigationSlot(
  serviceNavigationHtml: string,
  options: {
    navigationSlotHtml?: string;
    endSlotHtml?: string;
  },
): string {
  let html = serviceNavigationHtml;

  if (options.navigationSlotHtml) {
    html = html.replace(
      "\n            </ul>\n        </nav>",
      `\n${options.navigationSlotHtml}\n            </ul>\n        </nav>`,
    );
  }

  if (options.endSlotHtml) {
    html = html.replace(
      "\n    </div>\n\n    </div>\n\n  </section>",
      `\n    </div>\n\n    ${options.endSlotHtml}\n    </div>\n\n  </section>`,
    );
  }

  return html;
}

export function renderPageShell(headerContent: string): string {
  return `${renderSkipLink()}
<header class="govuk-template__header">
${headerContent}
</header>
<div class="govuk-width-container">
  <main class="govuk-main-wrapper govuk-!-padding-top-6 govuk-!-padding-bottom-6" id="main-content" role="main">
    <p class="govuk-body">Example page content below the header search pattern.</p>
  </main>
</div>`;
}
