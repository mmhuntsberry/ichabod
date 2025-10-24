---
title: Browser Frame
layout: component
---

```html {.example}
<ichabod-browser-frame href="https://ichabodui.org/" target="_blank">
  <ichabod-icon slot="icon" name="lock"></ichabod-icon>
  <ichabod-empty-state>
    <ichabod-icon slot="illustration" name="cheese"></ichabod-icon>
    Who moved my cheese?
  </ichabod-empty-state>
</ichabod-browser-frame>
```

## Examples

### Showing the address bar

Use the `label` attribute to show text in the address bar.

```html {.example}
<ichabod-browser-frame label="Sleepy cat facts" style="--body-padding: 4rem 1rem; text-align: center;">
  Cats sleep for around 70% of their lives.
</ichabod-browser-frame>
```

### Showing an icon

To show an icon or favicon in the address bar, use the `icon` slot.

```html {.example}
<ichabod-browser-frame label="Secure" style="--body-padding: 4rem 1rem; text-align: center;">
  <ichabod-icon slot="icon" name="lock"></ichabod-icon>
  A group of cats is called a <em>clowder</em>.
</ichabod-browser-frame>
```

### Providing a link

Use the `href` attribute to make the address bar a link. You can also use the `target`, `rel`, and `download` attributes for links.

When `label` is used, it will be shown as-is in the address bar. Otherwise, a simplified domain will be shown based on the value provided in `href`.

```html {.example}
<ichabod-browser-frame
  href="https://ichabodui.org/docs"
  label="ichabodui.org"
  target="_blank"
  rel="noreferrer noopener"
  style="--body-padding: 4rem 1rem; text-align: center;"
>
  The browser frame will open the linked URL when clicked.
</ichabod-browser-frame>
```

### Selecting the platform

The browser frame will automatically adapt to the user's platform (Windows or Mac/*nix). To show a specific one, set the `platform` attribute to `mac` or `windows`.

```html {.example .flex-row}
<ichabod-browser-frame 
  label="Mac" 
  platform="mac"
  style="--body-padding: 2rem 1rem; width: 300px; text-align: center;"
>
  I'm a Mac
</ichabod-browser-frame>

<ichabod-browser-frame 
  label="Windows" 
  platform="windows"
  style="--body-padding: 2rem 1rem; width: 300px; text-align: center;"
>
  And I'm a PC
</ichabod-browser-frame>
```

### Changing the size

The browser frame scales based on the current font size. To adjust it, set the `font-size` property with CSS.

```html {.example .flex-col}
<ichabod-browser-frame label="Smaller" style="font-size: 12px; --body-padding: 4rem 1rem; text-align: center;">
  This is much smaller than before.
</ichabod-browser-frame>

<ichabod-browser-frame label="Bigger" style="font-size: 20px; --body-padding: 4rem 1rem; text-align: center;">
  And this is much bigger.
</ichabod-browser-frame>
```

### Embedding content

The browser frame works well for embedding content like iframes, images, and other components to simulate how they would appear in a browser. Use the `flush` attribute to remove padding from within the body, which is useful for embedding edge-to-edge content.

```html {.example}
<ichabod-browser-frame label="unsplash.com/photos/cat" flush>
  <img
    alt="A gray tabby kitten meows"
    src="https://images.unsplash.com/photo-1600440090763-b942f3c562b6?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  >
</ichabod-browser-frame>
```

You can also embed videos.

```html {.example}
<ichabod-browser-frame label="youtube.com" flush>
  <iframe
    src="https://www.youtube.com/embed/y0sF5xhGreA?si=vN-Q9GI9UK5jH6f6" 
    frameborder="0" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
    referrerpolicy="strict-origin-when-cross-origin" 
    allowfullscreen
  ></iframe>
</ichabod-browser-frame>
```

And, of course, websites. Browser frame works particularly well with [zoomable frames](/docs/components/zoomable-frame).

```html {.example}
<ichabod-browser-frame label="ichabodui.org" flush>
  <img slot="icon" src="/assets/images/symbol-light.svg" alt="" style="translate: 0 .125em;">
  <ichabod-zoomable-frame 
    src="https://ichabodui.org/" 
    zoom="0.5" 
    style="width: 100%; height: 200%; border: none;"
  ></ichabod-zoomable-frame>
</ichabod-browser-frame>
```

### Theming

Browser frames automatically adapt to light and dark mode. To force a specific color scheme, add `class="ichabod-light"` or `class="ichabod-dark"`.

```html {.example .flex-row}
<ichabod-browser-frame 
  class="ichabod-light" 
  label="example.com" 
  style="--body-padding: 2rem 1rem; width: 300px; text-align: center;"
>
  This is the light theme
</ichabod-browser-frame>

<ichabod-browser-frame 
  class="ichabod-dark" 
  label="example.com" 
  style="--body-padding: 2rem 1rem; width: 300px; text-align: center;"
>
  This is the dark theme
</ichabod-browser-frame>
```

### Scrolling

Set a `max-height` on the browser frame to enable scrolling when content overflows.

```html {.example}
<ichabod-browser-frame label="example.com" style="max-height: 250px;">
  <p>Cats, with their graceful movements and independent personalities, have been companions to humans for millennia. Their hunting prowess, keen senses, and remarkable agility make them both effective predators and beloved pets. With their soft fur and mesmerizing eyes, cats have an undeniable aesthetic appeal that draws people to them.</p>
  <p>Though often seen as aloof, cats form meaningful bonds with their humans, communicating through various vocalizations and body language. Their playful nature and comfort-seeking behaviors bring warmth to the households they share. From their ichabod purrs to their spirited pounces, cats express themselves in ways that captivate their human companions.</p>
  <p>Whether they're exploring high perches, napping in sunbeams, or stalking imaginary prey, cats live according to their own mysterious agenda. This independence, combined with moments of affection on their terms, creates a unique relationship between cats and humans that has endured throughout history. Their curious nature and territorial instincts make them fascinating creatures to observe and interact with daily.</p>
</ichabod-browser-frame>
```

### Custom styling

You can customize the appearance of the browser frame using CSS custom properties and CSS parts.

```html {.example}
<ichabod-browser-frame
  id="browser__styling"
  label="example.com"
  platform="windows"
>
  <ichabod-icon slot="icon" name="sparkles"></ichabod-icon>
  This frame has custom styling with a violet theme.
</ichabod-browser-frame>

<style>
  #browser__styling {
    --border-color: #d8d9ff;
    --body-padding: 4rem 1rem;
    --header-background-color: #989cff;
    --address-background-color: #7a7dff;
    --address-color: white;
    --windows-control-color: white;

    color: #4f51a8;
    text-align: center;
    background-color: #f5f5ff;
    border-width: 0;

  &::part(address-bar) {
    font-weight: var(--ichabod-font-weight-semibold);
  }
} 
</style>
```