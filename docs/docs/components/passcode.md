---
title: Passcode
layout: component
---

```html {.example}
<ichabod-passcode 
  name="code"
  label="Authorization code"
  description="Open your authenticator app to get the code."
  format="### ###"
></ichabod-passcode>
```

## Examples

### Labels and descriptions

You can use the `label` and `description` attributes to provide plain text labels and descriptions for the passcode. If you want to provide HTML, use the `label` and `description` slots instead.

```html {.example}
<ichabod-passcode name="code" label="Verification code">
  <span slot="description">
    If you can't access the code, you can <a href="https://example.com/" target="_blank">reset your account</a>.
  </span>
</ichabod-passcode>
```

### Providing an initial value

Use the `value` attribute to provide an initial value for the passcode field.

```html {.example}
<ichabod-passcode name="code" label="Verify PIN" value="5309"></ichabod-passcode>
```

### Changing the input type

By default, only numbers are allowed in passcodes. To change this, set the `type` attribute to `alpha`, `alphanumeric`, or `any` to allow all characters. The component's [`inputmode`](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inputmode) will be set automatically based on the type.

```html {.example}
<ichabod-passcode label="Letters only" type="alpha"></ichabod-passcode><br>
<ichabod-passcode label="Letters and numbers" type="alphanumeric"></ichabod-passcode><br>
<ichabod-passcode label="Any character" type="any"></ichabod-passcode>
```

### Changing the format

The `format` attribute dictates how many characters are allowed and where delimiters are shown. Use `#` to represent an allowed character. Use space, dash, or any other character to show a delimiter. Delimiters will not be included in the submitted value.

```html {.example}
<ichabod-passcode label="Verification code" format="### ###" name="code"></ichabod-passcode><br>
<ichabod-passcode label="Super secret code" format="##–####" name="code"></ichabod-passcode>
```

### Case sensitivity

For alpha and alphanumeric passcodes, the value is shown in uppercase letters by default. To allow case sensitivity, add the `case-sensitive` attribute. In both cases, the value will be submitted as it was entered by the user.

```html {.example}
<ichabod-passcode 
  label="Case sensitive"
  type="alphanumeric"
  format="######"
  case-sensitive
></ichabod-passcode>
```

### Masking the value

Add the `masked` attribute to prevent the value from being shown on screen.

```html {.example}
<ichabod-passcode label="Masked" masked value="1234"></ichabod-passcode>
```

### Filled and unstyled passcodes

Set the `appearance` attribute to `normal`, `filled`, or `unstyled` to change the passcode's appearance.

```html {.example}
<ichabod-passcode appearance="normal" label="Normal passcode"></ichabod-passcode><br>
<ichabod-passcode appearance="filled" label="Filled passcode"></ichabod-passcode><br>
<ichabod-passcode appearance="unstyled" label="Unstyled passcode"></ichabod-passcode>
```

### Changing the size

Use the `size` attribute to change the passcode's size.

```html {.example}
<ichabod-passcode size="xs" label="Extra small"></ichabod-passcode><br>
<ichabod-passcode size="sm" label="Small"></ichabod-passcode><br>
<ichabod-passcode size="md" label="Medium"></ichabod-passcode><br>
<ichabod-passcode size="lg" label="Large"></ichabod-passcode><br>
<ichabod-passcode size="xl" label="Extra large"></ichabod-passcode>
```

### Disabling

Use the `disabled` attribute to disable the passcode.

```html {.example}
<ichabod-passcode label="Disabled" disabled></ichabod-passcode>
```

### Validation

A couple attributes can be used to enable validation using the [Constraint Validation API](https://developer.mozilla.org/en-US/docs/Web/HTML/Constraint_validation). These include `required` and `pattern`. They work exactly like their native counterparts.

```html {.example}
<form action="about:blank" method="get" target="_blank">
  <ichabod-passcode 
    name="required" 
    label="Required" 
    description="The code must be filled in completely."
    required
  ></ichabod-passcode><br>
  <ichabod-passcode 
    name="pattern" 
    label="Pattern" 
    description="The code must start with a letter and end with numbers."
    type="alphanumeric" 
    required 
    pattern="[A-Za-z]{1}[0-9]{3}" 
    format="#–###"
  ></ichabod-passcode><br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>
```

:::info
passcodes are fixed-length, so setting `required` will ensure that the field is not empty and contains the correct number of characters before submitting.
:::

### Using custom validation

Use the `setCustomValidity()` method to make the passcode invalid and show a custom error message on submit. This will override all other validation parameters. To clear the error, remove the attribute or set it to an empty string.

```html {.example}
<form action="about:blank" method="get" target="_blank" id="passcode__custom-validation">
  <ichabod-passcode
    name="code"
    label="Authorization code"
    description="This field will be invalid until custom validation is removed"
  ></ichabod-passcode>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
</form>

<script type="module">
  import { allDefined } from '/dist/ichabod.js';

  await allDefined();

  const form = document.getElementById('passcode__custom-validation');
  const passcode = form.querySelector('ichabod-passcode');

  passcode.setCustomValidity('Not so fast, bubba!');
</script>
```

### Styling validation

You can style valid and invalid passcodes using the `:valid` and `:invalid` pseudo classes.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="passcode__validation-pseudo">
  <ichabod-passcode
    name="name"
    label="Authorization code"
    description="This field is required"
    required
  ></ichabod-passcode>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .passcode__validation-pseudo {
    ichabod-passcode:valid {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-passcode:invalid {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```

However, these selectors will match even before the user has had a chance to fill out the form. More often than not, you'll want to use the `user-valid` and `user-invalid` [custom states](#custom-states) instead. This way, validation styles are only shown _after_ the user interacts with the form control or when the form is submitted.

```html {.example}
<form action="about:blank" method="get" target="_blank" class="passcode__validation-custom">
  <ichabod-passcode
    name="name"
    label="Authorization code"
    description="This field is required"
    required
  ></ichabod-passcode>
  <br>
  <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
  <ichabod-button type="reset">Reset</ichabod-button>
</form>

<style>
  .passcode__validation-custom {
    ichabod-passcode:state(user-valid) {
      outline: solid 2px var(--ichabod-constructive-stroke-mid);
      outline-offset: .5rem;
    }

    ichabod-passcode:state(user-invalid) {
      outline: solid 2px var(--ichabod-destructive-stroke-mid);
      outline-offset: .5rem;
    }
  }
</style>
```

### Styling passcodes

Passcodes are styled like form controls for consistency, but feel free to customize them to your liking. Here's an example using a [card](/docs/components/card) and some custom CSS.

```html {.example}
<ichabod-card class="passcode__centered">
  <ichabod-passcode 
    name="code"
    label="Access code"
    description="Enter the code we just texted you."
    format="### ###"
    class=""
  ></ichabod-passcode>
  <ichabod-button variant="primary">Submit</ichabod-button>
</ichabod-card>

<style>
  ichabod-card.passcode__centered {
    max-width: 360px;
    margin-inline: auto;

    &::part(body) {
      padding: 2.5rem 3rem 3rem 3rem;
    }

    ichabod-passcode {
      text-align: center;
      margin-block-end: 3rem;

      &::part(label) {
        max-width: none;
        font-size: 2rem;
      }

      &::part(description) {
        margin-block-end: 2rem;
      }

      &::part(visual-box) {
        margin-inline: auto;
      }
    }

    ichabod-button {
      width: 100%;
    }
  }
</style>
```