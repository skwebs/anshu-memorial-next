// postcss.config.js — Tailwind v4 uses its own PostCSS plugin
// autoprefixer is NOT needed; Tailwind v4 handles vendor prefixes natively
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
