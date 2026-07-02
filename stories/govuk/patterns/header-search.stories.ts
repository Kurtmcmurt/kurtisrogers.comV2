import type { Meta, StoryObj } from "@storybook/html";
import {
  headerSearchPatternStyles,
  renderExpandableSearchPanel,
  renderExpandableSearchToggle,
  renderInlineSearchItem,
  SERVICE_NAME,
} from "./header-search.content.js";
import {
  injectServiceNavigationSlot,
  renderBaseServiceNavigation,
  renderHeader,
  renderPageShell,
  renderPhaseBanner,
} from "./helpers.js";

function renderHeaderSearchPattern(options: {
  activeItem?: number;
  showPhaseBanner?: boolean;
  variant: "inline" | "expandable";
}): string {
  let serviceNavigation = renderBaseServiceNavigation({
    activeItem: options.activeItem,
    navigationLabel: "Main navigation",
  });

  if (options.variant === "inline") {
    serviceNavigation = injectServiceNavigationSlot(serviceNavigation, {
      navigationSlotHtml: renderInlineSearchItem(SERVICE_NAME),
    });
  } else {
    serviceNavigation = injectServiceNavigationSlot(serviceNavigation, {
      navigationSlotHtml: renderExpandableSearchToggle(SERVICE_NAME),
      endSlotHtml: renderExpandableSearchPanel(SERVICE_NAME),
    });
  }

  const headerContent = `${renderHeader()}
${options.showPhaseBanner ? renderPhaseBanner() : ""}
${serviceNavigation}`;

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
          "A GDS-compliant service search pattern inspired by the [GOV.UK header search](https://www.gov.uk/). GOV.UK uses a custom super navigation component for site-wide search; services should add search within the [Service navigation](https://design-system.service.gov.uk/components/service-navigation/) component using slots, with placeholder text such as “Search [your service]”.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

export const InlineServiceSearch: Story = {
  name: "inline service search",
  render: () => renderHeaderSearchPattern({ activeItem: 1, variant: "inline" }),
};

export const ExpandableHeaderSearch: Story = {
  name: "expandable header search",
  render: () =>
    renderHeaderSearchPattern({ activeItem: 2, variant: "expandable" }),
};

export const WithPhaseBanner: Story = {
  name: "expandable with phase banner",
  render: () =>
    renderHeaderSearchPattern({
      activeItem: 3,
      showPhaseBanner: true,
      variant: "expandable",
    }),
};
