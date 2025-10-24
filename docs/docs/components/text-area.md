---
title: Text Area
layout: component
---

```html {.example}
<ichabod-text-area name="feedback" label="Feedback"></ichabod-text-area>
```

## Examples

### Labels and descriptions

You can use the `label` and `description` attributes to provide plain text labels and descriptions for the text area. If you want to provide HTML, use the `label` and `description` slots instead.

```html {.example}
<ichabod-text-area name="feedback" label="Feedback">
  <span slot="description">
    For more information, <a href="https://example.com/" target="_blank">visit our website</a>.
  </span>
</ichabod-text-area>
```

### Providing an initial value

Use the `value` attribute to provide an initial value for the text area.

```html {.example}
<ichabod-text-area name="feedback" label="Feedback" value="This is the greatest and best song in the world."></ichabod-text-area>
```

### Adding a placeholder

Use the `placeholder` attribute to show a placeholder in the text area when it's empty.

```html {.example}
<ichabod-text-area 
  name="bio"
  label="Biography"
  placeholder="Tell us about yourself"
></ichabod-text-area>
```

### Changing the number of rows

Use the `rows` attribute to set the default number of text rows.

```html {.example}
<ichabod-text-area label="One row" rows="1"></ichabod-text-area><br>
<ichabod-text-area label="Five rows" rows="5"></ichabod-text-area>
```

### Resizing to fit content

Text areas can grow with their content by setting the `resize` property to `auto`. The minimum number of rows shown is determine by the `rows` attribute.

```html {.example}
<ichabod-text-area label="Resizing to fit" resize="auto" rows="4"></ichabod-text-area>
```

### Filled and unstyled text areas

Set the `appearance` attribute to `normal`, `filled`, or `unstyled` to change the text area's appearance.

```html {.example}
<ichabod-text-area appearance="normal" label="Normal text field" placeholder="Enter some text"></ichabod-text-area><br>
<ichabod-text-area appearance="filled" label="Filled" placeholder="Enter some text"></ichabod-text-area><br>
<ichabod-text-area appearance="unstyled" label="Unstyled" placeholder="Enter some text"></ichabod-text-area>
```

### Changing the size

Use the `size` attribute to change the text area's size.

```html {.example}
<ichabod-text-area size="xs" label="Extra small"></ichabod-text-area><br>
<ichabod-text-area size="sm" label="Small"></ichabod-text-area><br>
<ichabod-text-area size="md" label="Medium"></ichabod-text-area><br>
<ichabod-text-area size="lg" label="Large"></ichabod-text-area><br>
<ichabod-text-area size="xl" label="Extra large"></ichabod-text-area>
```

### Disabling

Use the `disabled` attribute to disable the text area.

```html {.example}
<ichabod-text-area label="Disabled" disabled></ichabod-text-area>
```

### Showing labels on the side

With the [`ichabod-side-label`](/docs/css-utilities/#showing-labels-on-the-side) utility, you can show labels on the side instead of on top of the text area. You can control the width of the label by setting the `--label-width` custom property.

```html {.example}
<ichabod-text-area 
  class="ichabod-side-label"
  style="--label-width: 8ch;"
  name="name" 
  label="Feedback" 
  description="Let us know what you think"
></ichabod-text-area>
```

### Validation

A number of attributes can be used to enable validation using the [Constraint Validation API](https://developer.mozilla.org/en-US/docs/Web/HTML/Constraint_validation). These include `required`, `minlength`, and `maxlength`. They work exactly like their native counterparts.

```html {.example}
<form action="about:blank" method="get" target="_blank">
  <ichabod-text-area name="required" label="Required" required></ichabod-text-area><br>
  <ichabod-text-area name="minlength" label="Minimum length (enter at least five characters)" required minlength="5"></ichabod-text-area><br>
  <ichabod-text-area name="maxlength" label="Maximum length (enter no more than five characters)" required maxlength="5"></ichabod-text-area><br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>
```

### Using custom validation

Use the `setCustomValidity()` method to make the text area invalid and show a custom error message on submit. This will override all other validation parameters. To clear the error, remove the attribute or set it to an empty string.

```html {.example}
<form action="about:blank" method="get" target="_blank" id="text-area__custom-validation">
  <ichabod-text-area 
    name="feedback"
    label="Feedback"
    description="This field will be invalid until custom validation is removed"
  ></ichabod-text-area>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
</form>

<script type="module">
  import { allDefined } from '/dist/ichabod.js';

  await allDefined();

  const form = document.getElementById('text-area__custom-validation');
  const textArea = form.querySelector('ichabod-text-area');

  textArea.setCustomValidity('Not so fast, bubba!');
</script>
```

### Styling validation

You can style valid and invalid text area using the `:valid` and `:invalid` pseudo classes.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="text-area__validation-pseudo">
  <ichabod-text-area 
    name="feedback"
    label="Feedback"
    description="This field is required"
    required
  ></ichabod-text-area>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .text-area__validation-pseudo {
    ichabod-text-area:valid {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-text-area:invalid {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```

However, these selectors will match even before the user has had a chance to fill out the form. More often than not, you'll want to use the `user-valid` and `user-invalid` [custom states](#custom-states) instead. This way, validation styles are only shown _after_ the user interacts with the form control or when the form is submitted.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="text-area__validation-custom">
  <ichabod-text-area 
    name="feedback"
    label="Feedback"
    description="This field is required"
    required
  ></ichabod-text-area>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .text-area__validation-custom {
    ichabod-text-area:state(user-valid) {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-text-area:state(user-invalid) {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```