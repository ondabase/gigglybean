import { config } from "@gigglybean/eslint/base"

export default config({
  typescript: true,
  ignores: ["apps/**", "packages/**"],
}, {
  files: ["pnpm-workspace.yaml"],
  rules: {
    "pnpm/yaml-enforce-settings": "off",
  },
})
