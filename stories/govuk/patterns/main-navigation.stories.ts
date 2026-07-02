import type { Meta, StoryObj } from "@storybook/html";
import headerFixtures from "govuk-frontend/components/header/fixtures.json";
import phaseBannerFixtures from "govuk-frontend/components/phase-banner/fixtures.json";
import serviceNavigationFixtures from "govuk-frontend/components/service-navigation/fixtures.json";
import skipLinkFixtures from "govuk-frontend/components/skip-link/fixtures.json";

interface GovukFixtureFile {
  fixtures: { name: string; html?: string }[];
}

function fixtureHtml(file: GovukFixtureFile, name: string): string {
  const fixture = file.fixtures.find((item) => item.name === name);
  if (!fixture?.html) {
    throw new Error(`Fixture not found: ${name}`);
  }
  return fixture.html;
}

function renderServiceNavigation(options: {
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

function renderMainNavigation(options: {
  activeItem?: number;
  showPhaseBanner?: boolean;
  inverse?: boolean;
}): string {
  const skipLink = fixtureHtml(skipLinkFixtures, "default").replace(
    "#test-target-element",
    "#main-content",
  );
  const header = fixtureHtml(headerFixtures, "default").replace(
    'href="//gov.uk"',
    'href="#"',
  );
  const phaseBanner = options.showPhaseBanner
    ? fixtureHtml(phaseBannerFixtures, "default")
    : "";
  const serviceNavigation = renderServiceNavigation({
    activeItem: options.activeItem,
    inverse: options.inverse,
    navigationLabel: "Main navigation",
  });

  return `${skipLink}
<header class="govuk-template__header">
${header}
${phaseBanner}
${serviceNavigation}
</header>
<div class="govuk-width-container">
  <main class="govuk-main-wrapper govuk-!-padding-top-6 govuk-!-padding-bottom-6" id="main-content" role="main">
    <p class="govuk-body">Example page content below the main navigation.</p>
  </main>
</div>`;
}

const meta: Meta = {
  title: "GOV.UK Design System/Main Navigation",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    govuk: { fullBleed: true },
    docs: {
      description: {
        component:
          "The recommended page header navigation from the [Navigate a service](https://design-system.service.gov.uk/patterns/navigate-a-service/) pattern. Combines the skip link, GOV.UK header, optional phase banner, and service navigation with a `Main navigation` menu label.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  name: "default",
  render: () => renderMainNavigation({ activeItem: 1 }),
};

export const WithPhaseBanner: Story = {
  name: "with phase banner",
  render: () =>
    renderMainNavigation({
      activeItem: 2,
      showPhaseBanner: true,
    }),
};

export const Inverse: Story = {
  name: "inverse",
  render: () =>
    renderMainNavigation({
      activeItem: 3,
      inverse: true,
    }),
};
