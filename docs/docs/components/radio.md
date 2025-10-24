---
title: Radio
layout: component
---

Radios follow the [ARIA APG radio group pattern](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) for accessibility. Unlike native radio buttons, Ichabod radio items must be placed inside a radio controller as shown below.

```html {.example}
<ichabod-radio 
  label="Color" 
  description="Select a color for your new cat" 
  name="color" 
  value="black"
>
  <ichabod-radio-item value="black">Black</ichabod-radio-item>
  <ichabod-radio-item value="white">White</ichabod-radio-item>
  <ichabod-radio-item value="orange">Orange</ichabod-radio-item>
  <ichabod-radio-item value="gray">Gray</ichabod-radio-item>
</ichabod-radio>
```

## Examples

### Labels and descriptions

You can use the `label` and `description` attributes to provide plain text labels and descriptions for the radio. If you want to provide HTML, use the `label` and `description` slots instead.

```html {.example}
<ichabod-radio label="Favorite pet" name="animal">
  <span slot="description">
    For more information, <a href="https://example.com/" target="_blank">visit our website</a>.
  </span>
  <ichabod-radio-item value="cat">Cat</ichabod-radio-item>
  <ichabod-radio-item value="dog">Dog</ichabod-radio-item>
  <ichabod-radio-item value="bird">Bird</ichabod-radio-item>
  <ichabod-radio-item value="lizard">Lizard</ichabod-radio-item>
</ichabod-radio>
```

### Providing an initial value

Use the `value` attribute to provide an initial value for the radio. The value should match an existing radio item's value.

```html {.example}
<ichabod-radio label="Fur type" name="fur" value="short">
  <ichabod-radio-item value="short">Short</ichabod-radio-item>
  <ichabod-radio-item value="medium">Medium</ichabod-radio-item>
  <ichabod-radio-item value="long">Long</ichabod-radio-item>
  <ichabod-radio-item value="hairless">Hairless</ichabod-radio-item>
</ichabod-radio>
```

:::warn
This behavior is different from native radios that use the `checked` attribute to set the value. With `<ichabod-radio>`, always use the `value` attribute to set the value.
:::

### Changing the orientation

To stack radio items on top of each other instead of side by side, set the `orientation` attribute to `vertical`.

```html {.example}
<ichabod-radio orientation="vertical" label="Fur type" name="fur">
  <ichabod-radio-item value="short">Short</ichabod-radio-item>
  <ichabod-radio-item value="medium">Medium</ichabod-radio-item>
  <ichabod-radio-item value="long">Long</ichabod-radio-item>
  <ichabod-radio-item value="hairless">Hairless</ichabod-radio-item>
</ichabod-radio>
```

### Filled radios

Set the `appearance` attribute to `filled` to change a radio item's appearance.

```html {.example}
<ichabod-radio label="Favorite pet" name="animal">
  <ichabod-radio-item appearance="filled" value="cat">Cat</ichabod-radio-item>
  <ichabod-radio-item appearance="filled" value="dog">Dog</ichabod-radio-item>
  <ichabod-radio-item appearance="filled" value="bird">Bird</ichabod-radio-item>
  <ichabod-radio-item appearance="filled" value="lizard">Lizard</ichabod-radio-item>
</ichabod-radio>
```

### Changing the size

Use the `size` attribute to change a radio item's size.

```html {.example}
<ichabod-radio label="Select a size" name="size" orientation="vertical">
  <ichabod-radio-item size="xs" value="a">Extra small</ichabod-radio-item>
  <ichabod-radio-item size="sm" value="b">Small</ichabod-radio-item>
  <ichabod-radio-item size="md" value="c">Medium</ichabod-radio-item>
  <ichabod-radio-item size="lg" value="d">Large</ichabod-radio-item>
  <ichabod-radio-item size="xl" value="e">Extra large</ichabod-radio-item>
</ichabod-radio>
```

### Disabling

To disable the entire control, add the `disabled` attribute to the radio element.

```html {.example}
<ichabod-radio label="Favorite pet" name="animal" disabled value="cat">
  <ichabod-radio-item value="cat">Cat</ichabod-radio-item>
  <ichabod-radio-item value="dog">Dog</ichabod-radio-item>
  <ichabod-radio-item value="bird">Bird</ichabod-radio-item>
  <ichabod-radio-item value="lizard">Lizard</ichabod-radio-item>
</ichabod-radio>
```

To disable individual options, add the `disabled` attribute to one or more radio items.

```html {.example}
<ichabod-radio label="Favorite pet" name="animal" value="cat">
  <ichabod-radio-item value="cat">Cat</ichabod-radio-item>
  <ichabod-radio-item value="dog" disabled>Dog</ichabod-radio-item>
  <ichabod-radio-item value="bird" disabled>Bird</ichabod-radio-item>
  <ichabod-radio-item value="lizard">Lizard</ichabod-radio-item>
</ichabod-radio>
```

### Validation

The `required` attribute can be applied to enable validation using the [Constraint Validation API](https://developer.mozilla.org/en-US/docs/Web/HTML/Constraint_validation). This will prevent form submission until a radio item is checked.

```html {.example}
<form action="about:blank" method="get" target="_blank">
  <ichabod-radio label="Select one" name="animal" required>
    <ichabod-radio-item value="cats">Cats</ichabod-radio-item>
    <ichabod-radio-item value="dogs">Dogs</ichabod-radio-item>
  </ichabod-radio>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>
```

### Using custom validation

Use the `setCustomValidity()` method to make the radio invalid and show a custom error message on submit. This will override all other validation parameters. To clear the error, remove the attribute or set it to an empty string.

```html {.example}
<form action="about:blank" method="get" target="_blank" id="radio__custom-validation">
  <ichabod-radio label="Select one" name="animal">
    <ichabod-radio-item value="cats">Cats</ichabod-radio-item>
    <ichabod-radio-item value="dogs">Dogs</ichabod-radio-item>
  </ichabod-radio>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<script type="module">
  import { allDefined } from '/dist/ichabod.js';

  await allDefined();

  const form = document.getElementById('radio__custom-validation');
  const radio = form.querySelector('ichabod-radio');

  radio.setCustomValidity('Not so fast, bubba!');
</script>
```

### Styling validation

You can style valid and invalid radios using the `:valid` and `:invalid` pseudo classes.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="radio__validation-pseudo">
  <ichabod-radio label="Select one" name="animal" required>
    <ichabod-radio-item value="cats">Cats</ichabod-radio-item>
    <ichabod-radio-item value="dogs">Dogs</ichabod-radio-item>
  </ichabod-radio>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .radio__validation-pseudo {
    ichabod-radio:valid {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-radio:invalid {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```

However, these selectors will match even before the user has had a chance to fill out the form. More often than not, you'll want to use the `user-valid` and `user-invalid` [custom states](#custom-states) instead. This way, validation styles are only shown _after_ the user interacts with the form control or when the form is submitted.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="radio__validation-custom">
  <ichabod-radio label="Select one" name="animal" required>
    <ichabod-radio-item value="cats">Cats</ichabod-radio-item>
    <ichabod-radio-item value="dogs">Dogs</ichabod-radio-item>
  </ichabod-radio>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .radio__validation-custom {
    ichabod-radio:state(user-valid) {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-radio:state(user-invalid) {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```

### Styling radios

Radios come with a simple, minimal appearance. Feel free to customize them with your own styles. Here are some examples, for inspiration.

```html {.example}
<ichabod-radio label="How would you like to login?" name="auth" class="radio__auth">
  <ichabod-radio-item value="magic">
    <ichabod-icon name="wand"></ichabod-icon> Magic link
  </ichabod-radio-item>
  <ichabod-radio-item value="password">
    <ichabod-icon name="password"></ichabod-icon> Password
  </ichabod-radio-item>
</ichabod-radio>

<style>
  .radio__auth {
    ichabod-radio-item {
      background: var(--ichabod-paper-color);
      border: solid 1px var(--ichabod-neutral-stroke-soft);
      border-radius: .5rem;
      box-shadow: var(--ichabod-shadow-softer);
      padding: 1rem;
      cursor: pointer;
    }

    ichabod-radio-item:state(checked) {
      background-color: var(--ichabod-primary-fill-softer);
      border-color: var(--ichabod-primary-stroke-soft);
    }

    ichabod-radio-item:focus-visible {
      outline: var(--ichabod-focus-ring);
      outline-offset: var(--ichabod-focus-offset);
    }    
  }
</style>
```

```html {.example}
<ichabod-radio 
  label="Select a plan" 
  description="All plans come with a free cat"
  name="plan" 
  class="radio__hosting"
>
  <ichabod-radio-item value="startup">
    Startup<br>
    <small>12GB &middot; 6 CPUs &middot; 256GB SSD</small> 
  </ichabod-radio-item>

  <ichabod-radio-item value="business">
    Business<br>
    <small>16GB &middot; 8 CPUs &middot; 512GB SSD</small> 
  </ichabod-radio-item>
  
  <ichabod-radio-item value="enterprise">
    Enterprise<br>
    <small>32GB &middot; 12 CPUs &middot; 1TB SSD</small>
  </ichabod-radio-item>
</ichabod-radio>

<style>
  .radio__hosting {
    ichabod-radio-item {
      position: relative;
      width: 100%;
      background: var(--ichabod-paper-color);
      border: solid 1px var(--ichabod-neutral-stroke-soft);
      box-shadow: var(--ichabod-shadow-softer);
      border-radius: .5rem;
      padding: 1rem;
    }

    ichabod-radio-item::part(label) {
      width: 100%;
      display: block;
    }

    ichabod-radio-item::part(visual-box) {
      position: absolute;
      top: calc(50% - .625rem);
      right: 1rem;
    }

    ichabod-radio-item:state(checked) {
      background-color: var(--ichabod-primary-fill-softer);
      border-color: var(--ichabod-primary-stroke-soft);
    }

    ichabod-radio-item:focus-visible {
      outline: var(--ichabod-focus-ring);
      outline-offset: 2px;
    }    

    small {
      color: var(--ichabod-text-muted);
    }
  }  
</style>
```

```html {.example}
<ichabod-radio 
  label="Color" 
  description="Choose a color for your new device" 
  name="color" 
  class="radio__colors"
>
  <ichabod-radio-item value="silver" style="color: #b6b9c9;">Silver</ichabod-radio-item>
  <ichabod-radio-item value="blue" style="color: #83c0f5;">Blue</ichabod-radio-item>
  <ichabod-radio-item value="rose" style="color: #eea3bb;">Rose</ichabod-radio-item>
  <ichabod-radio-item value="gold" style="color: #d1b86c;">Gold</ichabod-radio-item>
</ichabod-radio>

<style>
  .radio__colors {
    &::part(group) {
      gap: .5rem;
    }

    ichabod-radio-item {
      width: 3rem;
      height: 3rem;
      background-color: currentColor;
      background-image: linear-gradient(#fff8, transparent);
      box-shadow: inset 0 1px 2px color-mix(in oklab, currentColor, black 12.5%);
      border-radius: var(--ichabod-border-radius-circle);
      cursor: pointer;
    }

    ichabod-radio-item:state(checked) {
      outline: var(--ichabod-border-style) var(--ichabod-focus-width) currentColor;
      outline-offset: 2px;
    }

    ichabod-radio-item:focus-visible {
      outline: var(--ichabod-focus-ring);
      outline-offset: 2px;
    }    

    ichabod-radio-item::part(label) {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      white-space: nowrap;
      clip-path: inset(50%);
    }
  }
</style>
```

:::warn
It's not recommended to hide the radio button unless your styles make it very clear to users that the control is selectable.
:::