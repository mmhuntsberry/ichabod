---
title: Toggle Tag
layout: component
---

Toggle tags can be used just like [checkboxes](/docs/components/checkbox) and [switches](/docs/components/switch) to turn features on and off. You can listen for state changes with the `ichabod-input` event and submit them with forms by adding `name` and `value` attributes.

Toggle tags should generally be used in groups. In fact, they work best when place inside of [checkbox groups](/docs/components/checkbox-group). Assistive devices will recognize tag checkboxes as standard checkboxes.

```html {.example}
<ichabod-checkbox-group label="Amenities" style="--gap: .5em; max-width: 460px;">
  <ichabod-toggle-tag name="amenities" value="coffee">
    <ichabod-icon name="coffee"></ichabod-icon> 
    Coffee
  </ichabod-toggle-tag>
  <ichabod-toggle-tag name="amenities" value="laundry">
    <ichabod-icon name="wash-machine"></ichabod-icon> 
    Laundry
  </ichabod-toggle-tag>
  <ichabod-toggle-tag name="amenities" value="microwave">
    <ichabod-icon name="microwave"></ichabod-icon> 
    Microwave
  </ichabod-toggle-tag>
  <ichabod-toggle-tag name="amenities" value="parking">
    <ichabod-icon name="parking"></ichabod-icon> 
    Parking
  </ichabod-toggle-tag>
  <ichabod-toggle-tag name="amenities" value="pet-friendly">
    <ichabod-icon name="cat"></ichabod-icon> 
    Pet friendly
  </ichabod-toggle-tag>
  <ichabod-toggle-tag name="amenities" value="pool">
    <ichabod-icon name="pool"></ichabod-icon> 
    Pool
  </ichabod-toggle-tag>
  <ichabod-toggle-tag name="amenities" value="tv">
    <ichabod-icon name="device-tv"></ichabod-icon> 
    TV
  </ichabod-toggle-tag>
  <ichabod-toggle-tag name="amenities" value="wifi">
    <ichabod-icon name="wifi"></ichabod-icon> 
    Wifi
  </ichabod-toggle-tag>
</ichabod-checkbox-group>
```

## Examples

### Checked initially

Add the `checked` attribute to check the toggle tag initially.

```html {.example}
<ichabod-checkbox-group label="Default notifications" style="--gap: .5em;">
  <ichabod-toggle-tag name="notifications" value="email" checked>
    <ichabod-icon name="mail"></ichabod-icon>
    Email updates
  </ichabod-toggle-tag>
  <ichabod-toggle-tag name="notifications" value="push" checked>
    <ichabod-icon name="bell"></ichabod-icon>
    Push notifications
  </ichabod-toggle-tag>
  <ichabod-toggle-tag name="notifications" value="sms">
    <ichabod-icon name="message-circle"></ichabod-icon>
    SMS alerts
  </ichabod-toggle-tag>
  <ichabod-toggle-tag name="notifications" value="phone">
    <ichabod-icon name="phone"></ichabod-icon>
    Phone calls
  </ichabod-toggle-tag>
</ichabod-checkbox-group>
```

### Changing the size

Use the `size` attribute to make toggle tags larger or smaller. The available sizes are `xs`, `sm`, `md` (default), `lg`, and `xl`.

```html {.example}
<div style="display: flex; flex-direction: column; gap: 1rem; align-items: flex-start;">
 <div>
   <label style="display: block; margin-block-end: 0.5rem; font-weight: 600;">Extra small</label>
   <ichabod-checkbox-group style="--gap: .5em;">
     <ichabod-toggle-tag size="xs" name="xs-sizes" value="xs">XS</ichabod-toggle-tag>
     <ichabod-toggle-tag size="xs" name="xs-sizes" value="s">S</ichabod-toggle-tag>
     <ichabod-toggle-tag size="xs" name="xs-sizes" value="m">M</ichabod-toggle-tag>
     <ichabod-toggle-tag size="xs" name="xs-sizes" value="l">L</ichabod-toggle-tag>
     <ichabod-toggle-tag size="xs" name="xs-sizes" value="xl">XL</ichabod-toggle-tag>
   </ichabod-checkbox-group>
 </div>
 
 <div>
   <label style="display: block; margin-block-end: 0.5rem; font-weight: 600;">Small</label>
   <ichabod-checkbox-group style="--gap: .5em;">
     <ichabod-toggle-tag size="sm" name="sm-sizes" value="xs">XS</ichabod-toggle-tag>
     <ichabod-toggle-tag size="sm" name="sm-sizes" value="s">S</ichabod-toggle-tag>
     <ichabod-toggle-tag size="sm" name="sm-sizes" value="m">M</ichabod-toggle-tag>
     <ichabod-toggle-tag size="sm" name="sm-sizes" value="l">L</ichabod-toggle-tag>
     <ichabod-toggle-tag size="sm" name="sm-sizes" value="xl">XL</ichabod-toggle-tag>
   </ichabod-checkbox-group>
 </div>
 
 <div>
   <label style="display: block; margin-block-end: 0.5rem; font-weight: 600;">Medium (default)</label>
   <ichabod-checkbox-group style="--gap: .5em;">
     <ichabod-toggle-tag size="md" name="md-sizes" value="xs">XS</ichabod-toggle-tag>
     <ichabod-toggle-tag size="md" name="md-sizes" value="s">S</ichabod-toggle-tag>
     <ichabod-toggle-tag size="md" name="md-sizes" value="m">M</ichabod-toggle-tag>
     <ichabod-toggle-tag size="md" name="md-sizes" value="l">L</ichabod-toggle-tag>
     <ichabod-toggle-tag size="md" name="md-sizes" value="xl">XL</ichabod-toggle-tag>
   </ichabod-checkbox-group>
 </div>
 
 <div>
   <label style="display: block; margin-block-end: 0.5rem; font-weight: 600;">Large</label>
   <ichabod-checkbox-group style="--gap: .5em;">
     <ichabod-toggle-tag size="lg" name="lg-sizes" value="xs">XS</ichabod-toggle-tag>
     <ichabod-toggle-tag size="lg" name="lg-sizes" value="s">S</ichabod-toggle-tag>
     <ichabod-toggle-tag size="lg" name="lg-sizes" value="m">M</ichabod-toggle-tag>
     <ichabod-toggle-tag size="lg" name="lg-sizes" value="l">L</ichabod-toggle-tag>
     <ichabod-toggle-tag size="lg" name="lg-sizes" value="xl">XL</ichabod-toggle-tag>
   </ichabod-checkbox-group>
 </div>
 
 <div>
   <label style="display: block; margin-block-end: 0.5rem; font-weight: 600;">Extra large</label>
   <ichabod-checkbox-group style="--gap: .5em;">
     <ichabod-toggle-tag size="xl" name="xl-sizes" value="xs">XS</ichabod-toggle-tag>
     <ichabod-toggle-tag size="xl" name="xl-sizes" value="s">S</ichabod-toggle-tag>
     <ichabod-toggle-tag size="xl" name="xl-sizes" value="m">M</ichabod-toggle-tag>
     <ichabod-toggle-tag size="xl" name="xl-sizes" value="l">L</ichabod-toggle-tag>
     <ichabod-toggle-tag size="xl" name="xl-sizes" value="xl">XL</ichabod-toggle-tag>
   </ichabod-checkbox-group>
 </div>
</div>
```

### Disabling toggle tags

Use the `disabled` attribute to prevent interaction with toggle tags. Disabled tags will appear faded and won't respond to clicks or keyboard input.

```html {.example}
<ichabod-checkbox-group label="Options" style="--gap: .5em;">
  <ichabod-toggle-tag name="options" value="option1">Option 1</ichabod-toggle-tag>
  <ichabod-toggle-tag name="options" value="option2" disabled>Option 2</ichabod-toggle-tag>
  <ichabod-toggle-tag name="options" value="option3">Option 3</ichabod-toggle-tag>
</ichabod-checkbox-group>
```

### Handling form submission

Toggle tags are form-associated custom elements that behave like native checkboxes when submitting forms. When a toggle tag is checked, its `name` and `value` attributes are included in the form data, just like a standard checkbox.

```html {.example}
<form id="toggle-tag__form" action="about:blank" target="_blank">
  <ichabod-checkbox-group label="Languages" style="--gap: .5em; margin-bottom: 1.5rem;">
    <ichabod-toggle-tag name="languages" value="cpp">C++</ichabod-toggle-tag>
    <ichabod-toggle-tag name="languages" value="go">Go</ichabod-toggle-tag>
    <ichabod-toggle-tag name="languages" value="javascript" checked>JavaScript</ichabod-toggle-tag>
    <ichabod-toggle-tag name="languages" value="php">PHP</ichabod-toggle-tag>
    <ichabod-toggle-tag name="languages" value="python">Python</ichabod-toggle-tag>
    <ichabod-toggle-tag name="languages" value="qb">QBasic</ichabod-toggle-tag>
    <ichabod-toggle-tag name="languages" value="rust">Rust</ichabod-toggle-tag>
  </ichabod-checkbox-group>
  
  <ichabod-button type="submit">Submit</ichabod-button>
</form>
```
