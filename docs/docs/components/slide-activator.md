---
title: Slide Activator
layout: component
---

Slide activators are unidirectional. Once activated by the user, they can only be reset programmatically. The deliberate friction in activation, followed by a locked state, helps prevent accidental triggering and ensures intentional actions are committed.

```html {.example}
<ichabod-slide-activator 
  label="Slide to activate"
  activated-label="Activated"
  attention="shimmer" 
  id="slide-activator__overview" 
  style="max-width: 340px;"
>
</ichabod-slide-activator>

<script>
  const slideActivator = document.getElementById('slide-activator__overview');

  // When the component is activated
  slideActivator.addEventListener('ichabod-activate', () => {
    // Deactivate it for the demo after two seconds
    setTimeout(() => slideActivator.activated = false, 2000);
  });
</script>
```

:::info
For demonstration purposes, most of the examples on this page reset themselves shortly after activation.
:::

## Examples

### Handling activation

You should always provide a label using the `label` attribute to describe the control to users. In most cases, you'll also want to show a separate label when the control is activated. Use the `activated-label` attribute to do this. For labels that require HTML, use the respective slots instead.

When the control is activated, a `ichabod-before-activate` event will be emitted. You can call `event.preventDefault()` to prevent the activation if needed. Once the control is finally activated, a subsequent `ichabod-activate` event will be emitted. If you deactivate the control programmatically, the corresponding `ichabod-before-deactivate` and `ichabod-deactivate` events will be emitted.

You can use these events to execute code to run on activation and deactivation.

```html {.example}
<div id="slide-activator__activation">
  <ichabod-slide-activator 
    label="Slide to activate"
    activated-label="Activated"
  ></ichabod-slide-activator>

  <ichabod-button disabled>Deactivate</ichabod-button>
</div>

<script>
  const container = document.getElementById('slide-activator__activation');
  const slideActivator = container.querySelector('ichabod-slide-activator');
  const button = container.querySelector('ichabod-button');

  // Deactivate it
  button.addEventListener('click', () => {
    slideActivator.activated = false;
  });

  // Update the button state when activated
  slideActivator.addEventListener('ichabod-activate', () => {
    button.disabled = false;
  });

  // Update the button state when deactivated
  slideActivator.addEventListener('ichabod-deactivate', () => {
    button.disabled = true;
  });
</script>

<style>
  #slide-activator__activation {
    ichabod-slide-activator {
      max-width: 340px;
      margin-bottom: 1rem; 
    }
  }
</style>
```

### Tracking slide progress

The readonly `--thumb-position` custom property will be set to a value between 0 and 1 on the host element, representing how far the user has slid the thumb toward activation. You can use this to transition styles at different thresholds.

Additionally, a `ichabod-progress` event will be emitted while the user slides the thumb. This event contains an `event.detail.percent` payload with a corresponding number between 0 and 1.

```html {.example}
<div id="slide-activator__progress">
  <ichabod-slide-activator 
    label="Slide to place order"
    activated-label="Order received"
  ></ichabod-slide-activator>
  Progress: <ichabod-number number="0" type="percent"></ichabod-number>
</div>

<script>
  const container = document.getElementById('slide-activator__progress');
  const slideActivator = container.querySelector('ichabod-slide-activator');
  const progress = container.querySelector('ichabod-number');

  // Update progress as the user drags
  slideActivator.addEventListener('ichabod-progress', event => {
    progress.number = event.detail.percent * 100;
  });

  // Update the label and reset the demo when component is activated
  slideActivator.addEventListener('ichabod-activate', () => {
    // Deactivate it for the demo after two seconds
    setTimeout(() => slideActivator.activated = false, 2000);
  });
</script>

<style>
  #slide-activator__progress {
    ichabod-slide-activator {
      max-width: 340px;
      margin-bottom: 1rem;
      transition: none;

      /* Change the background color as the user slides the thumb */
      background-color: 
        color-mix(
          in oklab, 
          var(--ichabod-neutral-fill-soft) calc((1 - var(--thumb-position)) * 100%), 
          var(--ichabod-constructive-fill-mid) calc(var(--thumb-position) * 100%)
        );

      /* Change the text color when activated */
      &:state(activated) {
        color: var(--ichabod-constructive-text-on-mid);
      }
    }
  }
</style>
```

### Customizing icons

Use the `thumb` slot to provide your own icon(s) for the thumb. If you want to change the icon depending on the activation state, use the `:state(activated)` selector to show/hide the respective icons with CSS.

```html {.example}
<ichabod-slide-activator 
  label="Slide to unlock" 
  activated-label="Unlocked"
  id="slide-activator__icons"
>
  <ichabod-icon slot="thumb" name="lock"></ichabod-icon>
  <ichabod-icon slot="thumb" name="lock-open-2"></ichabod-icon>
</ichabod-slide-activator>

<script>
  const slideActivator = document.getElementById('slide-activator__icons');

  // When the component is activated
  slideActivator.addEventListener('ichabod-activate', () => {
    // Deactivate it for the demo after two seconds
    setTimeout(() => slideActivator.activated = false, 2000);
  });
</script>

<style>
  ichabod-slide-activator#slide-activator__icons {
    max-width: 340px;

    /* Show locked until activated, then show unlocked */
    &:state(activated) ichabod-icon[name="lock"],
    &:not(:state(activated)) ichabod-icon[name="lock-open-2"] {
      display: none;
    }
  }
</style>
```

### Drawing attention

Set the `attention` attribute to `shimmer` to provide a subtle visual hint via animation. The animation pauses when the slide activator is activated.

```html {.example}
<ichabod-slide-activator 
  label="Slide to release cats"
  activated-label="Releasing cats…"
  attention="shimmer" 
  id="slide-activator__attention" 
>
  <ichabod-icon slot="thumb" name="cat"></ichabod-icon>
</ichabod-slide-activator>

<script>
  const slideActivator = document.getElementById('slide-activator__attention');

  // When the component is activated
  slideActivator.addEventListener('ichabod-activate', () => {
    // Deactivate it for the demo after two seconds
    setTimeout(() => slideActivator.activated = false, 2000);
  });
</script>

<style>
  ichabod-slide-activator#slide-activator__attention {
    max-width: 340px;

    /* Head tilt*/
    ichabod-icon {
      transition: 300ms rotate ease-out;
    }

    &:state(activated) ichabod-icon {
      rotate: 20deg;
    }
  }
</style>
```

### Disabling

Use the `disabled` attribute to disable the slide activator. The control cannot be activated or focused while disabled.

```html {.example}
<ichabod-slide-activator 
  label="Slide to activate" 
  disabled 
  style="max-width: 340px;"
></ichabod-slide-activator>
```

### Styling slide activators

Slide activators come with a simple, minimal appearance. Feel free to customize them with your own styles, icons, and animations.

```html {.example}
<ichabod-slide-activator 
  label="Empty the box" 
  activated-label="Emptying…"
  attention="shimmer" 
  id="slide-activator__styling"
>
  <ichabod-icon slot="thumb" name="arrow-right"></ichabod-icon>
  <ichabod-spinner slot="thumb"></ichabod-spinner>
</ichabod-slide-activator>

<script>
  const slideActivator = document.getElementById('slide-activator__styling');

  // When the component is activated
  slideActivator.addEventListener('ichabod-activate', () => {
    // Deactivate it for the demo after two seconds
    setTimeout(() => slideActivator.activated = false, 2000);
  });
</script>

<style>
  ichabod-slide-activator#slide-activator__styling {
    --border-radius: var(--ichabod-border-radius-pill);
    --thumb-width: 5rem;
    --thumb-inset: 0.25rem;
    --shimmer-color: #fff2;
    --current-color: 
      color-mix(
        in oklab, 
        firebrick calc(var(--thumb-position) * 100%), 
        #0284c7 calc((1 - var(--thumb-position)) * 100%)
      );
    height: 4rem;
    max-width: 340px;
    background-color: var(--current-color);
    font-weight: var(--ichabod-font-weight-semibold);
    color: white;
    
    &:focus-within {
      outline-color: var(--current-color) !important;
    }

    /* Animate when activated */
    &:state(activated) {
      animation: pulse 0.6s ease-out forwards;
    }

    /* Slightly bigger icons */
    ichabod-icon {
      font-size: 1.5rem;
    }

    ichabod-spinner {
      --indicator-color: firebrick;
      --track-color: color-mix(in oklab, firebrick, transparent 80%);
    }

    /* Show arrow icon until activated, then show trash */
    &:state(activated) ichabod-icon[name="arrow-right"],
    &:not(:state(activated)) ichabod-spinner {
      display: none;
    }

    /* Bounce animation for fun */
    ichabod-icon[name="arrow-right"] {
      animation: bounce-right 1s infinite;

      /* Flip for RTL */
      &:dir(rtl) {
        scale: -1;
      }
    }  
  }

  @keyframes bounce-right {
    0%, 100% {
      transform: translateX(0);
    }
    50% {
      transform: translateX(6px);
    }
  }

  @keyframes pulse {
    0% {
      transform: scale(1);
      filter: brightness(1);
    }
    20% {
      transform: scale(1.05);
      filter: brightness(1.2);
    }
    40% {
      transform: scale(0.95);
      filter: brightness(0.9);
    }
    60% {
      transform: scale(1.02);
      filter: brightness(1.1);
    }
    80% {
      transform: scale(0.98);
      filter: brightness(0.95);
    }
    100% {
      transform: scale(1);
      filter: brightness(1);
    }
  }
</style>
```