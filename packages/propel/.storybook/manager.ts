import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

const mgmt-automationTheme = create({
  base: "dark",
  brandTitle: "mgmt-automation UI",
  brandUrl: "https://mgmt-automation.so",
  brandImage: "mgmt-automation-lockup-light.svg",
  brandTarget: "_self",
});

addons.setConfig({
  theme: mgmt-automationTheme,
});
