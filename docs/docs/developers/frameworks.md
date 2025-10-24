---
title: Frameworks
description: How to get started with Ichabod and your favorite framework.
layout: docs
---

If you're using a framework, you shouldn't use the autoloader. Frameworks should typically be bundled to avoid timing issues with your app's lifecycle and autoloading.

Instead, install Ichabod via npm and manually [import each component](/docs/#manually-importing) as shown in the examples below.

To install Ichabod via npm, use the following command.

```sh
npm install @ichabodui/ichabod
```

Next, load the default theme and the optional CSS reset. Depending on your framework, you might need to adjust the way these stylesheets are imported.

```html
<!-- Ichabod theme -->
<link rel="stylesheet" href="@ichabodui/ichabod/themes/ichabod.css">

<!-- Optional CSS reset -->
<link rel="stylesheet" href="@ichabodui/ichabod/themes/restyle.css">
```

If you're using icons or other assets, you will need to copy Ichabod's `dist/assets` folder into your app and [configure the library path](/docs/#setting-the-library-path) for icons and other assets to work.

```js
import { setLibraryPath } from '@ichabodui/ichabod';

setLibraryPath('/path/to/ichabod/dist');
```

:::info
Since you're using npm instead of the autoloader, you only need to copy `dist/assets`. You can safely ignore all other files and folders in `dist`. However, make sure the library path points to `dist` and not `dist/assets`.
:::

Some frameworks require configuration for them to recognize custom elements. Look for your framework below for more details.

## Angular

Import Ichabod components into the root app module and enable the custom elements schema as shown below.

```ts
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';

// Import one or more Ichabod components here
import '@ichabodui/ichabod/components/button/button.js';

@NgModule({
  // ...
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})

export class AppModule {
  // ...
}
```

Now you can import Ichabod components and use them in your Angular app like regular HTML elements.

## Vue

Configure Vue's compiler options to recognize Ichabod components.

```ts
import { createApp } from 'vue';
import App from './App.vue';

const app = createApp(App);

// Tell Vue that all <ichabod-*> elements are custom elements
app.config.compilerOptions.isCustomElement = tag => tag.startsWith('ichabod-');

app.mount('#app');
```

Now you can import Ichabod components and use them in your Vue app like regular HTML elements.

```html
<template>
  <ichabod-button variant="primary">Click me</ichabod-button>
</template>

<script>
import '@ichabodui/ichabod/components/button/button.js';

export default {
  name: 'App',
  // ...
}
</script>
```

## Preact

Preact plays nicely with custom elements without additional configuration. Just import the component and use it like a regular HTML element.

```tsx
import { h } from 'preact';
import { useState } from 'preact/hooks';
import '@ichabodui/ichabod/components/button/button.js';

export function Component() {
  return (
    <ichabod-button variant="primary">Click me</ichabod-button>
  );
}
```

If you're using TypeScript, you can import JSX types for a better developer experience:

```tsx
import type {} from '@ichabodui/ichabod/jsx';
import '@ichabodui/ichabod/components/button/button.js';

export function Component() {
  return (
    <ichabod-button variant="primary">Click me</ichabod-button>
  );
}
```

This provides inline documentation, autocomplete, and type-safe validation for every component.

Alternatively, you can create a declaration file and extend JSX's `IntrinsicElements` as shown below.

```ts
import type { CustomElements, CustomCssProperties } from '@ichabodui/ichabod/jsx';

declare module 'preact' {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  interface CSSProperties extends CustomCssProperties {}
}
```

## SolidJS

SolidJS plays nicely with custom elements without additional configuration. Just import the component and use it like a regular HTML element.

```tsx
import '@ichabodui/ichabod/components/button/button.js';

function App() {
  return (
    <ichabod-button variant="primary">
      Click me
    </ichabod-button>
  );
}

export default App;
```

If you're using TypeScript, you can import JSX types for a better developer experience:

```tsx
import type {} from '@ichabodui/ichabod/jsx';
import '@ichabodui/ichabod/components/button/button.js';

function App() {
  return (
    <ichabod-button variant="primary">
      Click me
    </ichabod-button>
  );
}

export default App;
```

This provides inline documentation, autocomplete, and type-safe validation for every component.

Alternatively, you can create a declaration file and extend JSX's `IntrinsicElements` as shown below.

```ts
import type { CustomElements } from '@ichabodui/ichabod/jsx';

declare module 'solid-js' {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
}
```

## Svelte

Svelte plays nicely with custom elements without additional configuration. Just import the component and use it like a regular HTML element.

```html
<script>
  import '@ichabodui/ichabod/components/button/button.js';
</script>

<ichabod-button variant="primary">
  Click me
</ichabod-button>
```

## React

React 19 [added support for custom elements](https://react.dev/blog/2024/04/25/react-19#support-for-custom-elements) and generally works well with them.

```jsx
import '@ichabodui/ichabod/components/button/button.js';

function App() {
 return (
   <ichabod-button variant="primary">Click me</ichabod-button>
 );
}

export default App;
```

If you're using TypeScript, you can import JSX types for a better developer experience:

```tsx
import type {} from '@ichabodui/ichabod/jsx';
import '@ichabodui/ichabod/components/button/button.js';

function App() {
  return (
    <ichabod-button variant="primary">Click me</ichabod-button>
  );
}

export default App;
```

This provides inline documentation, autocomplete, and type-safe validation for every component.

Alternatively, you can create a declaration file and extend JSX's `IntrinsicElements` as shown below.

```ts
import type { CustomElements, CustomCssProperties } from '@ichabodui/ichabod/jsx';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  interface CSSProperties extends CustomCssProperties {}
}
```

Alas, **React 18 and below** are [harder to work with](https://custom-elements-everywhere.com/#react) because:

> React passes all data to Custom Elements in the form of HTML attributes. For primitive data this is fine, but the system breaks down when passing rich data, like objects or arrays. In these instances you end up with stringified values like `some-attr="[object Object]"` which can't actually be used.

Older versions of React also struggles with native events:

> Because React implements its own synthetic event system, it cannot listen for DOM events coming from Custom Elements without the use of a workaround. Developers will need to reference their Custom Elements using a ref and manually attach event listeners with addEventListener. This makes working with Custom Elements cumbersome.

While it's possible to use custom elements in React 18 and below, the experience is less than optimal. Some custom element libraries provide wrappers to improve the experience in older versions of React, but supporting legacy frameworks isn't an objective of this project.

If you need to React 18 or below, consider trying [this utility](https://www.npmjs.com/package/@lit-labs/react) for a more idiomatic experience.

<img class="whiskers-center" src="/assets/images/whiskers/with-skateboard.svg" alt="Whiskers the mouse riding a skateboard">
