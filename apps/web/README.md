# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react)
  uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc)
  uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable
type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install
[eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x)
and
[eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom)
for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

## Storybook

```sh
npm run storybook        # http://127.0.0.1:6006
npm run build-storybook  # static output in storybook-static/
npm run check:storybook  # type-check stories and configuration
```

Stories cover Select (single/multiple selection, long lists), character and persona cards, fields,
buttons, menus and form states. The preview uses the app's dark theme and Nunito. Switch RU/EN in
the toolbar. Card actions are logged; no backend is needed. Deletion confirmation remains in the
application page.

Storybook uses its own Vite config so it does not run the application router generator. See the
[official React/Vite integration](https://storybook.js.org/docs/get-started/frameworks/react-vite).

## Frontend conventions

Frontend components use shared typography/radius/transition tokens and responsive mixins. `Select`
supports `renderOption`/`renderValue`; `Avatar` supports a custom `fallback`; `Button` forwards
native button props/ref and supports `compact` size. Chat DTOs follow the server contract; see
[chat previews](stories/chat/README.md) for adapters, content encoding, and deferred API
integration.

The token, SCSS and base-component conventions are defined in the
[frontend styling standard](../../docs/architecture/frontend/styling.md).

Constants always live in a dedicated `constants.ts` next to the code that uses them. Keep them in
the component/module folder by default and lift them to the slice/feature `constants.ts` only when
several modules on that level need the same value. Do not collect unrelated constants in one global
file.

Avatars are always 1:1. All avatar containers use the shared `--radius-avatar` token so the
rounded-square shape stays consistent across cards, chats, and the crop editor.

Until the MVP is implemented and verified, accessibility is not a readiness criterion. Do not add
new ARIA attributes, screen-reader flows, tab-order checks, or other accessibility improvements, and
do not block work on them. Existing accessibility attributes do not have to be removed;
accessibility is a separate stage after the MVP.

The existing format/lint/style commands include `src`, `stories`, and `.storybook`. Storybook
source/configuration is included in TypeScript project configuration. These commands were not run as
part of this refactor; validation is manual for now.
