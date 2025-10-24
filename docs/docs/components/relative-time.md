---
title: Relative Time
layout: component
---

```html {.example}
<ichabod-relative-time date="2024-02-02 12:39:00"></ichabod-relative-time>
```

:::info
If you pass a string to the `date` attribute, always use the [ISO 8601 format](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString). Otherwise, ambiguous dates such as 01/02/2000 can be parsed as January 2 or February 1 depending on the client's locale.
:::

## Examples

### Changing the format

You can change how the time is displayed with the `format` attribute. Available options include `narrow`, `short`, and `long`.

```html {.example}
<ichabod-relative-time format="narrow" date="2024-02-02 12:39:00"></ichabod-relative-time><br>
<ichabod-relative-time format="short" date="2024-02-02 12:39:00"></ichabod-relative-time><br>
<ichabod-relative-time format="long" date="2024-02-02 12:39:00"></ichabod-relative-time>
```

### Using date objects

If you have a reference to the element, you can pass a [Date object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) instead of a string.

```html {.example}
<ichabod-relative-time id="relative-time__objects"></ichabod-relative-time>

<script>
  const relativeTime = document.getElementById('relative-time__objects');

  relativeTime.date = new Date(Date.now() - 10 * 60 * 1000); // 10 mins ago
</script>
```

### Updating live

Add the `live` attribute to automatically update the time as it passes.

```html {.example}
<ichabod-relative-time live id="relative-time__live"></ichabod-relative-time>

<br><br>

<ichabod-button>Reset</ichabod-button>

<script>
  const relativeTime = document.getElementById('relative-time__live');
  const button = relativeTime.parentElement.querySelector('ichabod-button');

  relativeTime.date = new Date(Date.now());

  button.addEventListener('click', () => {
    relativeTime.date = new Date();
  });
</script>
```

### Localizing dates

Set the `lang` attribute on the element to change the language.

```html {.example}
<ichabod-relative-time lang="es" date="2024-02-02 12:39:00"></ichabod-relative-time><br>
<ichabod-relative-time lang="de" date="2024-02-02 12:39:00"></ichabod-relative-time><br>
<ichabod-relative-time lang="ru" date="2024-02-02 12:39:00"></ichabod-relative-time>
```

:::info
This component also updates based on the page's language, which can be set using `<html lang="…">`.
:::