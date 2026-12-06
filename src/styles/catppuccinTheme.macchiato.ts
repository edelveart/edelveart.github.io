import { createCatppuccinPlugin } from "@catppuccin/daisyui";

export default createCatppuccinPlugin(
  "macchiato",
  {
    primary: "lavender", // primary: default = mauve
    secondary: "teal",
    info: "flamingo", //  info: default = sky, optional good is teal
    accent: "flamingo", // pink
    // "accent-content": "sapphire",
    "base-content": "text",
    "secondary-content": "subtext1",
    "neutral-content": "subtext0",
  },
  {
    default: true,
  },
);
