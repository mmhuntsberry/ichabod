---
title: Bytes
layout: component
---

```html {.example}
<ichabod-bytes value="240000000"></ichabod-bytes>
```

## Examples

### Formatting bytes

Set the `value` attribute to indicate the number of bytes to format.

```html {.example}
<ichabod-bytes value="68000"></ichabod-bytes>
```

### Formatting bits

Set the `unit` attribute to `bit` to output bits instead of bytes.

```html {.example}
<ichabod-bytes value="42000000000" unit="bit"></ichabod-bytes>
```

### Localizing output

Use the `lang` attribute to format the output in a different locale.

```html {.example}
<ichabod-bytes value="12300000" lang="en"></ichabod-bytes><br>
<ichabod-bytes value="12300000" lang="es"></ichabod-bytes><br>
<ichabod-bytes value="12300000" lang="de"></ichabod-bytes><br>
<ichabod-bytes value="12300000" lang="ru"></ichabod-bytes>
```