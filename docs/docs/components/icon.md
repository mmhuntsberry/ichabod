---
title: Icon
layout: component
---

Ichabod includes thousands of beautifully designed SVG icons from the popular [Tabler Icons](https://tabler.io/icons) library. In addition, it's flexible enough that you can [replace](#changing-the-default-icon-library) or [supplement](#registering-icon-libraries) the default icon set.

```html {.example}
<div style="font-size: 1.5rem;">
  <ichabod-icon name="pencil"></ichabod-icon>
  <ichabod-icon name="settings"></ichabod-icon>
  <ichabod-icon name="trash"></ichabod-icon>  
</div>
```

:::info
A common pitfall of this component is not [setting the library's path](/docs/#setting-the-library-path). It's easy to do and, if you're not using the CDN, some assets won't be able to load without it. If you're not seeing icons where they should be, this is probably why!
:::

## Examples

### Built-in icons

Ichabod includes the popular [Tabler Icons](https://tabler.io/icons) library out of the box. Use the `name` attribute to specify which icon should be drawn.

```html {.example}
<div style="font-size: 1.5rem;">
  <ichabod-icon name="home"></ichabod-icon>
  <ichabod-icon name="bug"></ichabod-icon>
  <ichabod-icon name="bell"></ichabod-icon>
  <ichabod-icon name="microphone"></ichabod-icon>
  <ichabod-icon name="message"></ichabod-icon>
</div>
```

<p>
  <ichabod-button href="/docs/icon-search">
    Search for icons
    <ichabod-icon slot="end" name="chevron-right"></ichabod-icon>
  </ichabod-button>
</p>

### Setting the icon family

Some libraries have more than one family of icons to group them into different styles. To specify the icon family, use the `family` attribute. [Tabler Icons](https://tabler.io/icons), the default icon library, has two families to choose from: `filled` and `outline` (default).

```html {.example}
<div style="font-size: 1.5rem;">
  <ichabod-icon family="outline" name="ghost"></ichabod-icon>
  <ichabod-icon family="outline" name="star"></ichabod-icon>
  <ichabod-icon family="outline" name="balloon"></ichabod-icon>
  <ichabod-icon family="outline" name="heart"></ichabod-icon>

  <br>

  <ichabod-icon family="filled" name="ghost"></ichabod-icon>
  <ichabod-icon family="filled" name="star"></ichabod-icon>
  <ichabod-icon family="filled" name="balloon"></ichabod-icon>
  <ichabod-icon family="filled" name="heart"></ichabod-icon>
</div>
```

### Labeling icons

By default, icons are considered presentational elements. However, you can add the `label` attribute to any icon to make it available to assistive devices such as screen readers.

```html {.example}
<div style="font-size: 1.5rem;">
  <ichabod-icon label="Edit" name="pencil"></ichabod-icon>
  <ichabod-icon label="Settings" name="settings"></ichabod-icon>
  <ichabod-icon label="Delete" name="trash"></ichabod-icon>  
</div>
```

### Changing the size

Icons are sized relative to the current font size. This allows you to place them into many contexts without having to explicitly size them. To change the size, set the `font-size` property on the icon or an ancestor element.

```html {.example}
<ichabod-icon name="thumb-up" style="font-size: 1.5em;"></ichabod-icon>
<ichabod-icon name="thumb-up" style="font-size: 2em;"></ichabod-icon>
<ichabod-icon name="thumb-up" style="font-size: 2.5em;"></ichabod-icon>
```

### Flipping icons

Icons can be flipped horizontally or vertically using the `flip-x` and `flip-y` attributes. You can combine both attributes to flip an icon in both directions.

```html {.example}
<div style="font-size: 2rem;">
  <ichabod-icon name="horse-toy"></ichabod-icon>
  <ichabod-icon name="horse-toy" flip-x></ichabod-icon>
  <ichabod-icon name="horse-toy" flip-y></ichabod-icon>
  <ichabod-icon name="horse-toy" flip-x flip-y></ichabod-icon>
</div>
```

### Rotating icons

Icons can be rotated to any angle using the `rotate` attribute. The value represents the rotation in degrees.

```html {.example}
<div style="font-size: 2rem;">
  <ichabod-icon name="horse-toy"></ichabod-icon>
  <ichabod-icon name="horse-toy" rotate="45"></ichabod-icon>
  <ichabod-icon name="horse-toy" rotate="90"></ichabod-icon>
  <ichabod-icon name="horse-toy" rotate="135"></ichabod-icon>
  <ichabod-icon name="horse-toy" rotate="225"></ichabod-icon>
  <ichabod-icon name="horse-toy" rotate="270"></ichabod-icon>
  <ichabod-icon name="horse-toy" rotate="315"></ichabod-icon>
</div>
```

### Changing the stroke

You can change the thickness of the default icon library's icons by setting the `stroke-width` property on the icon. For best results, use a value between 1px and 2px at 0.25px intervals. If icons look too thick or thin at various sizes, try adjusting their stroke width!

```html {.example}
<div style="font-size: 1.5rem;">
  <ichabod-icon name="cat" style="stroke-width: 1px;"></ichabod-icon>
  <ichabod-icon name="cat" style="stroke-width: 1.5px;"></ichabod-icon>
  <ichabod-icon name="cat" style="stroke-width: 2px;"></ichabod-icon>
</div>
```

:::info
This will only work for SVGs designed to have customizable strokes.
:::

### Changing the color

Icons inherit the current text color. To change it, set the `color` property on the icon or an ancestor element.

```html {.example}
<div style="font-size: 1.5rem;">
  <ichabod-icon name="gift" style="color: royalblue;"></ichabod-icon>
  <ichabod-icon name="gift" style="color: deeppink;"></ichabod-icon>
  <ichabod-icon name="gift" style="color: forestgreen;"></ichabod-icon>
</div>
```

## Registering icon libraries

You can register additional icon libraries using the `registerIconLibrary()` function. The example below has detailed comments explaining each step of the registration process, and additional examples can be found later in this section.

```html
<script type="module">
  import { registerIconLibrary } from '/dist/ichabod.js';

  // This registers a new icon library called "my-icons"
  registerIconLibrary('my-icons', {
    //
    // The resolve function is required. It must be a callback that 
    // accepts two string arguments: the name of the icon and an 
    // optional icon family (e.g. solid, outline). These values are 
    // passed through from: <ichabod-icon name="..." family="...">
    //
    // The resolver must return a URL of an SVG located at a 
    // CORS-enabled endpoint. You can also return SVG data URIs.
    //
    resolve: (name, family) => {
      return `https://example.com/path/to/icons/${family}/${name}.svg`
    },
    //
    // The mutate function is optional. It must be a callback that 
    // accepts one argument, an `SVGElement`, you can use to modify 
    // the icon before it gets rendered.
    //
    // The mutator is handy when you're pulling in SVGs from, for 
    // example, a CDN and you need to adjust the fill, stroke, and 
    // other properties.
    //
    mutate: svg =>  {
      svg.setAttribute('fill', 'currentColor');
    }
  });
</script>
```

It's fine to add icons to the page before registering an icon library. They just won't be fetched or rendered until registration.

You can unregister icon libraries using the `unregisterIconLibrary()` function. However, this will cause existing icons that reference the library to disappear. Unregistering can be useful when you no longer need to display icons from a specific library.

```js
import { unregisterIconLibrary } from '/dist/ichabod.js';

unregisterIconLibrary('my-icons');
```

### Changing the default icon library

To change the default icon library, override it by registering a new one called `default`. This will let you skip setting `<ichabod-icon library="...">` on every single icon. This is only recommended if you want to completely replace the default icon library.

```js
import { registerIconLibrary } from '/dist/ichabod.js';

registerIconLibrary('default', {
  // ...
});
```

### Changing the system icon library

Ichabod also has a system icon library that provides a small number of icons for internal use. These icons are served as base64-encoded data URIs, which allows them to load instantly and not require the [library path](/docs/#setting-the-library-path) to be set.

Changing the system library isn't recommended, but it is possible. To change the system icon library, override it by registering a new one called `system`.

```js
import { registerIconLibrary } from '/dist/ichabod.js';

registerIconLibrary('system', {
  // ...
});
```

:::warn
If you choose to change the system library, you must reimplement _all_ of the system icons found in `src/utilities/icon-library.ts`. Otherwise, icons will be absent from the components that use them.
:::

### Bootstrap icons

This example demonstrates how to load the [Bootstrap Icons](https://icons.getbootstrap.com/) library using the jsDelivr CDN. Available families include `regular` (default) and `filled`.

```html {.example}
<script type="module">
  import { registerIconLibrary } from '/dist/ichabod.js';

  registerIconLibrary('bootstrap', {
    resolve: (name, family) => {
      const suffix = family === 'filled' ? '-fill' : '';
      return `https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/icons/${name}${suffix}.svg`
    }
  });
</script>

<div style="font-size: 1.5em;">
  <ichabod-icon library="bootstrap" name="house"></ichabod-icon>
  <ichabod-icon library="bootstrap" name="bug"></ichabod-icon>
  <ichabod-icon library="bootstrap" name="bell"></ichabod-icon>
  <ichabod-icon library="bootstrap" name="mic"></ichabod-icon>
  <ichabod-icon library="bootstrap" name="chat"></ichabod-icon>

  <br>

  <ichabod-icon library="bootstrap" family="filled" name="house"></ichabod-icon>
  <ichabod-icon library="bootstrap" family="filled" name="bug"></ichabod-icon>
  <ichabod-icon library="bootstrap" family="filled" name="bell"></ichabod-icon>
  <ichabod-icon library="bootstrap" family="filled" name="mic"></ichabod-icon>
  <ichabod-icon library="bootstrap" family="filled" name="chat"></ichabod-icon>
</div>
```

### Boxicons

This example demonstrates how to load the [Boxicons](https://boxicons.com/) library using the jsDelivr CDN. Available families include `regular` (default), `solid`, and `logos`.

```html {.example}
<script type="module">
  import { registerIconLibrary } from '/dist/ichabod.js';

  registerIconLibrary('boxicons', {
    resolve: (name, family = 'regular') => {
      const baseUrl = 'https://cdn.jsdelivr.net/npm/boxicons@2.1.4/svg/';

      switch (family) {
        case 'solid':
          return `${baseUrl}solid/bxs-${name}.svg`;
        case 'logos':
          return `${baseUrl}logos/bxl-${name}.svg`;
        default:
          return `${baseUrl}regular/bx-${name}.svg`;
      }
    },
    mutate: svg => svg.setAttribute('fill', 'currentColor')
  });
</script>

<div style="font-size: 1.5em;">
  <ichabod-icon library="boxicons" name="home"></ichabod-icon>
  <ichabod-icon library="boxicons" name="bug"></ichabod-icon>
  <ichabod-icon library="boxicons" name="bell"></ichabod-icon>
  <ichabod-icon library="boxicons" name="microphone"></ichabod-icon>
  <ichabod-icon library="boxicons" name="chat"></ichabod-icon>

  <br>

  <ichabod-icon library="boxicons" family="solid" name="home"></ichabod-icon>
  <ichabod-icon library="boxicons" family="solid" name="bug"></ichabod-icon>
  <ichabod-icon library="boxicons" family="solid" name="bell"></ichabod-icon>
  <ichabod-icon library="boxicons" family="solid" name="microphone"></ichabod-icon>
  <ichabod-icon library="boxicons" family="solid" name="chat"></ichabod-icon>
</div>
```

### Jam icons

This example demonstrates how to load the [Jam icons](https://jam-icons.com/) library using the jsDelivr CDN. Available families include `outline` (default) and `filled`.

```html {.example}
<script type="module">
  import { registerIconLibrary } from '/dist/ichabod.js';

  registerIconLibrary('jam', {
    resolve: (name, family) => {
      const suffix = family === 'filled' ? '-f' : '';
      return `https://cdn.jsdelivr.net/npm/jam-icons@2.0.0/svg/${name}${suffix}.svg`;
    },
    mutate: svg => svg.setAttribute('fill', 'currentColor')
  });
</script>

<div style="font-size: 1.5em;">
  <ichabod-icon library="jam" name="home"></ichabod-icon>
  <ichabod-icon library="jam" name="bug"></ichabod-icon>
  <ichabod-icon library="jam" name="bell"></ichabod-icon>
  <ichabod-icon library="jam" name="mic"></ichabod-icon>
  <ichabod-icon library="jam" name="message-alt"></ichabod-icon>

  <br>

  <ichabod-icon library="jam" family="filled" name="home"></ichabod-icon>
  <ichabod-icon library="jam" family="filled" name="bug"></ichabod-icon>
  <ichabod-icon library="jam" family="filled" name="bell"></ichabod-icon>
  <ichabod-icon library="jam" family="filled" name="mic"></ichabod-icon>
  <ichabod-icon library="jam" family="filled" name="message-alt"></ichabod-icon>
</div>
```

### Lucide icons

This example demonstrates how to load the [Lucide](https://lucide.dev/icons/) library using the jsDelivr CDN. Only one family is available from this set.

```html {.example}
<script type="module">
  import { registerIconLibrary } from '/dist/ichabod.js';

  registerIconLibrary('lucide', {
    resolve: name => `https://cdn.jsdelivr.net/npm/lucide-static@0.344.0/icons/${name}.svg`
  });
</script>

<div style="font-size: 1.5em;">
  <ichabod-icon library="lucide" name="home"></ichabod-icon>
  <ichabod-icon library="lucide" name="bug"></ichabod-icon>
  <ichabod-icon library="lucide" name="bell"></ichabod-icon>
  <ichabod-icon library="lucide" name="mic"></ichabod-icon>
  <ichabod-icon library="lucide" name="message-circle"></ichabod-icon>
</div>
```

### Myna UI icons

This example demonstrates how to load the [Myna UI icons](https://mynaui.com/icons) library using the jsDelivr CDN. Available families include `outline` (default) and `solid`.

```html {.example}
<script type="module">
  import { registerIconLibrary } from '/dist/ichabod.js';

  registerIconLibrary('myna', {
    resolve: (name, family) => {
      const folder = family === 'solid' ? 'icons-solid' : 'icons';
      return `https://cdn.jsdelivr.net/npm/@mynaui/icons@0.3.2/${folder}/${name}.svg`;
    }
  });
</script>

<div style="font-size: 1.5em;">
  <ichabod-icon library="myna" name="home"></ichabod-icon>
  <ichabod-icon library="myna" name="daze-ghost"></ichabod-icon>
  <ichabod-icon library="myna" name="bell"></ichabod-icon>
  <ichabod-icon library="myna" name="microphone"></ichabod-icon>
  <ichabod-icon library="myna" name="message"></ichabod-icon>

  <br>

  <ichabod-icon library="myna" name="home" family="solid"></ichabod-icon>
  <ichabod-icon library="myna" name="daze-ghost" family="solid"></ichabod-icon>
  <ichabod-icon library="myna" name="bell" family="solid"></ichabod-icon>
  <ichabod-icon library="myna" name="microphone" family="solid"></ichabod-icon>
  <ichabod-icon library="myna" name="message" family="solid"></ichabod-icon>  
</div>
```
