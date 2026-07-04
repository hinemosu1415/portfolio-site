import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  preflight: true,
  include: ["./src/**/*.{ts,tsx}"],
  exclude: [],
  outdir: "styled-system",
  jsxFramework: "react",
  theme: {
    extend: {
      tokens: {
        fonts: {
          body: { value: '"Inter", "Noto Sans JP", system-ui, sans-serif' },
        },
        colors: {
          ink: { value: "#181818" },
          muted: { value: "#33383f" },
          line: { value: "#d9dde3" },
          paper: { value: "#fbfbfc" },
          surface: { value: "#ffffff" },
          accent: { value: "#181818" },
          accentSoft: { value: "#eef1f4" },
        },
      },
    },
  },
  globalCss: {
    html: {
      scrollBehavior: "smooth",
      scrollbarGutter: "stable",
      background: "paper",
      color: "ink",
      fontFamily: "body",
    },
    body: {
      margin: 0,
      minWidth: "320px",
      minHeight: "100vh",
    },
    "a, button": {
      WebkitTapHighlightColor: "transparent",
    },
    "::selection": {
      background: "accentSoft",
    },
  },
});
