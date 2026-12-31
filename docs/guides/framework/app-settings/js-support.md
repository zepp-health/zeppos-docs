---
title: JavaScript support
sidebar_label: JavaScript support
---

## Running restrictions

For security reasons, dynamic execution of JS code is not allowed in Mini Programs, i.e.

- JS code execution using `eval` is not supported
- The use of `new Function` to create functions is not supported
  - except for `new Function('return this')`.

## ECMAScript Support

Support for ES6 language features.

## Available Global APIs

The Settings App (`setting/index.js`) runs in an isolated JavaScript runtime environment:

- **Injected Settings globals**: `AppSettingsPage`, `View`, `Section`, `Text`, `Link`, `Button`, `Image`, `Select`, `Slider`, `TextInput`, `Toggle`, `Toast`, `TextImageRow`, `Auth`.
- **Available standard JS & Web APIs**: `Object`, `Array`, `Boolean`, `String`, `Number`, `Symbol`, `Date`, `RegExp`, `Error`, `Promise`, `Map`, `Set`, `JSON`, `Math`, `console`, `fetch`, `Headers`, `Request`, `Response`, `setTimeout`, `clearTimeout`, `setInterval`, `clearInterval`, `encodeURIComponent`, `decodeURIComponent`, `parseInt`, `parseFloat`, `isNaN`, `isFinite`, `navigator`.
- **Module imports**: `import { gettext } from 'i18n'` and relative project files (`./...`). Do not `import` UI components or browser or third-party UI packages.
- **Unavailable APIs**: `window`, `document`, `localStorage`, `sessionStorage`, `URL`, `URLSearchParams`, global `settingsStorage` (use `props.settingsStorage`), and device-side `@zos/*` / `hm*` APIs.
