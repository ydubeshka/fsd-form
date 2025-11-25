/** @type {import('prettier').Config} */
const config = {
  endOfLine: "lf",
  singleQuote: false,
  trailingComma: "all",
  tabWidth: 2,
  useTabs: false,
  semi: true,
  arrowParens: "always",
  plugins: ["prettier-plugin-tailwindcss"],
};

module.exports = config;
