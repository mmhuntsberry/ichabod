---
title: Number
layout: component
---

```html {.example}
<ichabod-number number="10000000"></ichabod-number>
```

## Examples

### Grouping

The formatter groups numbers with thousands separators by default. To turn it off, set the `grouping` attribute to `never`.

```html {.example}
<ichabod-number grouping="never" number="10000000"></ichabod-number><br>
```

### Currency

To format currency, set `type="currency"` and apply the appropriate [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code to the `currency` attribute.

```html {.example}
<ichabod-number type="currency" currency="USD" number="25000"></ichabod-number><br>
<ichabod-number type="currency" currency="EUR" number="25000"></ichabod-number><br>
<ichabod-number type="currency" currency="RUB" number="25000"></ichabod-number>
```

### Percentages

To format a percentage, set `type="percent"`.

```html {.example}
<ichabod-number type="percent" number="0"></ichabod-number><br>
<ichabod-number type="percent" number="0.5"></ichabod-number><br>
<ichabod-number type="percent" number="1"></ichabod-number><br>
```

### Units

You can format a variety of different units. [Possible values can be found here.](https://tc39.es/ecma402/#table-sanctioned-single-unit-identifiers)

```html {.example}
<ichabod-number type="unit" unit="kilobyte" number="5.1"></ichabod-number><br>
<ichabod-number type="unit" unit="megabyte" number="3.45"></ichabod-number><br>
<ichabod-number type="unit" unit="centimeter" number="2.54"></ichabod-number><br>
<ichabod-number type="unit" unit="inch" number="1"></ichabod-number><br>
<ichabod-number type="unit" unit="fahrenheit" number="75"></ichabod-number><br>
<ichabod-number type="unit" unit="celsius" number="24"></ichabod-number><br>
<ichabod-number type="unit" unit="hour" number="6"></ichabod-number><br>
<ichabod-number type="unit" unit="minute" number="45"></ichabod-number><br>
<ichabod-number type="unit" unit="second" number="8"></ichabod-number><br>
```

Use the `unit-display` attribute to change how units are output. Possible values include `narrow`, `short`, and `long`.

```html {.example}
<ichabod-number type="unit" unit="hour" number="12" unit-display="narrow"></ichabod-number><br>
<ichabod-number type="unit" unit="hour" number="12" unit-display="short"></ichabod-number><br>
<ichabod-number type="unit" unit="hour" number="12" unit-display="long"></ichabod-number><br>
```

### Localization

Set the `lang` attribute on the element to change the language.

```html {.example}
<ichabod-number lang="en" number="100000000"></ichabod-number><br>
<ichabod-number lang="de" number="100000000"></ichabod-number><br>
<ichabod-number lang="ru" number="100000000"></ichabod-number>
```

:::info
This component also updates based on the page's language, which can be set using `<html lang="…">`.
:::

