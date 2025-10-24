---
title: Share
layout: component
---

In [supportive browsers](https://caniuse.com/?search=navigator.share), the system's share interface will be shown. In unsupportive browsers or unsecure contexts, the data is copied to the user's clipboard instead.

```html {.example}
<ichabod-share 
  label="Ichabod UI" 
  text="An awesome library for building on the Web." 
  url="https://ichabodui.org/"
></ichabod-share>
```

:::info
This component uses the Web Share API's [`share()`](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share) method, which requires a [secure context](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts). In other words, for maximum browser support, make sure the URL starts with `https://`.
:::

## Examples

### Using custom buttons

Use a custom button by simply slotting it in. Both [Ichabod buttons](/docs/components/button) and [native buttons](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button) are supported.

```html {.example .flex-row}
<ichabod-share 
  label="Ichabod UI" 
  text="An awesome library for building on the Web." 
  url="https://ichabodui.org/"
>
  <ichabod-button>
    <ichabod-icon slot="start" name="share-2"></ichabod-icon>
    Share
  </ichabod-button>
</ichabod-share>

<ichabod-share
  label="Ichabod UI" 
  text="An awesome library for building on the Web." 
  url="https://ichabodui.org/"
  style="margin-inline-end: 0.5rem;"
>
  <button>
    <ichabod-icon name="share"></ichabod-icon>
    Share
  </button>
</ichabod-share>
```

### Sharing a link

Set the `url` attribute to the URL you'd like to share. Although optional, it's usually a good idea to also provide a `label`.

```html {.example}
<ichabod-share 
  label="Cat on Wikipedia" 
  url="https://en.wikipedia.org/wiki/Cat"
></ichabod-share>
```

### Sharing plain text

Set the `text` attribute to the plain text you'd like to share. Although optional, it's usually a good idea to also provide a `label`.

```html {.example}
<ichabod-share 
  label="Check this out"
  text="I'm sharing this text with you from my website"
></ichabod-share>
```

### Sharing a file

Set the `files` property to an array of `File` objects you'd like to share. Although optional, it's usually a good idea to also provide a `label`.

```html {.example}
<div id="share__file">
  <ichabod-file-input label="Select an image to share" accept="image/*"></ichabod-file-input>
  <br>
  <ichabod-share label="Share image">
    <ichabod-button>
      <ichabod-icon slot="start" name="share-2"></ichabod-icon>
      Share selected image
    </ichabod-button>    
  </ichabod-share>
</div>

<script>
  const container = document.getElementById('share__file');
  const fileInput = container.querySelector('ichabod-file-input');    
  const share = container.querySelector('ichabod-share');

  // When a file is selected, try to share it
  fileInput.addEventListener('input', async (event) => {
    const file = event.target.files[0];
    
    // Pass the selected file to the share component
    if (file) {
      share.files = [file];
    } else {
      share.files = [];
    }
  });
</script>
```

### Disabling

Add the `disabled` attribute to disable the button and prevent sharing.

```html {.example}
<ichabod-share 
  label="Ichabod UI" 
  text="An awesome library for building on the Web." 
  url="https://ichabodui.org/" 
  disabled
></ichabod-share>
```
