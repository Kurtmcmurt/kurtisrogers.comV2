import type { Meta, StoryObj } from "@storybook/html";
import {
  renderBaseServiceNavigation,
  renderHeader,
  renderPageShell,
  renderPhaseBanner,
  renderSkipLink,
} from "./helpers.js";

function renderMainNavigation(options: {
  activeItem?: number;
  showPhaseBanner?: boolean;
  inverse?: boolean;
}): string {
  const headerContent = `${renderHeader()}
${options.showPhaseBanner ? renderPhaseBanner() : ""}
${renderBaseServiceNavigation({
  activeItem: options.activeItem,
  inverse: options.inverse,
  navigationLabel: "Main navigation",
})}`;

  return `${renderSkipLink()}
<header class="govuk-template__header">
${headerContent}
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
