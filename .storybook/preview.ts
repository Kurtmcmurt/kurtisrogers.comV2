import type { Preview } from "@storybook/html";
import { initAll } from "govuk-frontend/govuk-frontend.min.js";
import "govuk-frontend/govuk-frontend.min.css";
import { initHeaderSearchPatterns } from "./patterns/header-search.js";

document.documentElement.classList.add("govuk-template");
document.body.classList.add(
  "govuk-template__body",
  "js-enabled",
  "govuk-frontend-supported",
);

const preview: Preview = {
  parameters: {
    layout: "fullscreen",
    controls: { hideNoControlsWarning: true },
    a11y: { test: "todo" },
    options: {
      storySort: {
        order: [
          "GOV.UK Design System",
          ["Overview", "Main Navigation", "Header Search", "*"],
        ],
      },
    },
  },
  decorators: [
    (story, context) => {
      const fullBleed = context.parameters.govuk?.fullBleed === true;
      const frame = document.createElement("div");

      if (!fullBleed) {
        frame.className =
          "govuk-width-container govuk-!-padding-top-6 govuk-!-padding-bottom-6";
      }

      frame.innerHTML = story();

      queueMicrotask(() => {
        initAll({ scope: frame });
        initHeaderSearchPatterns(frame);
      });

      return frame;
    },
  ],
};

export default preview;
