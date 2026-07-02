import type { Meta, StoryObj } from "@storybook/html";
import {
  headerSearchPatternStyles,
  renderHeaderSearchMasthead,
} from "./header-search.content.js";
import { renderPageShell, renderPhaseBanner } from "./helpers.js";

function renderHeaderSearchPattern(options: {
  activeItem?: string;
  showPhaseBanner?: boolean;
  showServiceName?: boolean;
  variant: "inline" | "expandable";
}): string {
  const headerContent = `${renderHeaderSearchMasthead({
    activeItem: options.activeItem,
    variant: options.variant,
    showServiceName: options.showServiceName,
  })}
${options.showPhaseBanner ? renderPhaseBanner() : ""}`;

  return `${headerSearchPatternStyles()}
${renderPageShell(headerContent)}`;
}

const meta: Meta = {
  title: "GOV.UK Design System/Header Search",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    govuk: { fullBleed: true },
    docs: {
      description: {
        component:
          "A GDS-informed header search pattern inspired by the [GOV.UK header search](https://www.gov.uk/). GOV.UK places the logo, menu, and search in one masthead row. Services should scope search to the service and can show the service name in a separate band below, as recommended in the [Navigate a service](https://design-system.service.gov.uk/patterns/navigate-a-service/) pattern.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

export const InlineServiceSearch: Story = {
  name: "inline service search",
  render: () =>
    renderHeaderSearchPattern({
      activeItem: "home",
      showServiceName: true,
      variant: "inline",
    }),
};

export const ExpandableHeaderSearch: Story = {
  name: "expandable header search",
  render: () =>
    renderHeaderSearchPattern({
      activeItem: "section-2",
      showServiceName: true,
      variant: "expandable",
    }),
};

export const WithPhaseBanner: Story = {
  name: "expandable with phase banner",
  render: () =>
    renderHeaderSearchPattern({
      activeItem: "section-3",
      showPhaseBanner: true,
      showServiceName: true,
      variant: "expandable",
    }),
};
