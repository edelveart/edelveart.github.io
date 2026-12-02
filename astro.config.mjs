import { defineConfig, fontProviders } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
// import mdx from "@astrojs/mdx"; // NOT INSTALLED (only .md content)
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math"; // KaTeX
import rehypeKatex from "rehype-katex"; // KaTeX
import rehypeExternalLinks from "rehype-external-links";
import tailwindcss from "@tailwindcss/vite";
import { addCopyButton } from "shiki-transformer-copy-button";
import {
  MISC_RESOURCES,
  ERRATA_RESOURCES,
} from "@ts-config-path/lib/resources-paths";
// expressive-code

export default defineConfig({
  site: "https://edelveart.github.io",
  trailingSlash: "always",
  integrations: [
    // mdx(),
    sitemap({
      filter: (page) => {
        if (!page) return false;
        return (
          !page.startsWith("https://edelveart.github.io/store/") &&
          !page.startsWith("https://edelveart.github.io/services/")
        );
      },
      customPages: [
        ...MISC_RESOURCES.map(({ href }) => "https://edelveart.github.io" + href),
        ...ERRATA_RESOURCES.map(({ href }) => "https://edelveart.github.io" + href),
      ],
    }),
  ],
  //   compressHTML: true,

  vite: {
    plugins: [tailwindcss()],
  },

  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [
        rehypeKatex,
        [rehypeExternalLinks, { rel: ["noreferrer", "noopener"], target: "_blank" }],
      ],
    }),

    shikiConfig: {
      theme: "catppuccin-macchiato",
      wrap: false,
      transformers: [
        addCopyButton({
          toggle: 2000,
          button: {
            class: "my-copy-button",
            title: "copy",
          },
        }),
      ],
    },
  },

  fonts: [
    {
      provider: fontProviders.local(),
      name: "DM Sans",
      cssVariable: "--font-dm-sans",
      subsets: ["latin"],
      fallbacks: ["sans-serif"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/dm-sans.woff2"],
            weight: "400 700",
            style: "normal",
          },
        ],
      },
    },
    {
      provider: fontProviders.fontsource(),
      name: "Geist Mono",
      cssVariable: "--font-geist-mono",
      subsets: ["latin"],
      weights: [400],
      styles: ["normal"],
      fallbacks: ["monospace"],
    },
  ],

  image: {
    dangerouslyProcessSVG: true,
  },
});
