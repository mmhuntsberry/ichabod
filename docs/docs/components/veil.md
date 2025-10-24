---
title: Veil
layout: component
---

```html {.example}
<div id="veil__overview">
  <ichabod-veil active>
    <ichabod-card>
      <form>
        <ichabod-text-field label="Name" name="name" placeholder="Meowy McGee"></ichabod-text-field>
        <ichabod-text-area label="Feedback" name="feedback" placeholder="Tell us about your experience!"></ichabod-text-area>
        <ichabod-button type="submit" variant="primary">Submit</ichabod-button>
      </form>
    </ichabod-card>
  </ichabod-veil>

  <ichabod-button toggle="on">Activated</ichabod-button>
</div>

<style>
  #veil__overview {
    ichabod-veil {
      max-width: 360px;
      margin-block-end: 2rem;
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
  }
</style>

<script>
  const container = document.getElementById('veil__overview');
  const veil = container.querySelector('ichabod-veil');
  const form = container.querySelector('form');
  const activateButton = container.querySelector('ichabod-button[toggle]');

  form.addEventListener('submit', event => event.preventDefault());

  activateButton.addEventListener('click', () => {
    veil.active = activateButton.toggle === 'on';
  });
</script>
```

## Examples

### Controlling the veil

Veils are designed to wrap block-level content or [cover the entire screen](#fullscreen). They are invisible and remain dormant until you activate them. When a veil is activated, it will show its `front` slot and everything inside of it will become [inert](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert) until deactivated.

To activate a veil, set the `active` property to `true`. To deactivate a veil, set the `active` property to `false`.

```html
<ichabod-veil>
  <!-- Content to cover -->
</ichabod-veil>

<script>
  // Obtain a reference
  const veil = document.querySelector('ichabod-veil');

  // ...

  async function doSomething() {
    // Show the veil
    veil.active = true;

    // Do something, like post to the server
    await fetch('...');

    // Hide the veil
    veil.active = false;
  }
</script>
```

### Fullscreen

To cover the entire viewport, add the `fullscreen` attribute. Under the hood, a modal dialog is used to ensure the rest of the document is inert until the veil is deactivated.

```html {.example}
<div id="veil__fullscreen">
  <ichabod-veil fullscreen></ichabod-veil>
  <ichabod-button variant="primary">Try it for two seconds</ichabod-button>
</div>

<script>
  const container = document.getElementById('veil__fullscreen');
  const veil = container.querySelector('ichabod-veil');
  const button = container.querySelector('ichabod-button');
  
  button.addEventListener('click', () => {
    // Show the veil
    veil.active = true;

    // Simulate an async operation, then hide it
    setTimeout(() => veil.active = false, 2000);
  });
</script>
```

### Customizing the content

You can customize the content that appears in front of the veil using the `front` slot. This example shows a progress ring to reflect its progress while simulating an async save operation.

```html {.example}
<div id="veil__progress">
  <ichabod-veil>
    <!-- Content to cover -->
    <ichabod-card>
      <form>
        <ichabod-rating name="name" label="How would you rate our catnip?">
          <span slot="description">
            For details, please <a href="https://example.com/" target="_blank">visit our website</a>.
          </span>
        </ichabod-rating>
        <ichabod-button type="submit" variant="primary">Rate</ichabod-button>
      </form>
    </ichabod-card>

    <!-- Content in the front -->
    <ichabod-progress slot="front" appearance="ring" label="Progress">
      <span class="message">Updating…</span>
      <ichabod-icon name="check"></ichabod-icon>
    </ichabod-progress>
  </ichabod-veil>
</div>

<script>
  const container = document.getElementById('veil__progress');
  const veil = container.querySelector('ichabod-veil');
  const progress = container.querySelector('ichabod-progress');
  const saveButton = container.querySelector('ichabod-button');
  const form = container.querySelector('form');

  form.addEventListener('submit', event => {
    event.preventDefault();

    // Set the initial state
    progress.value = 0;
    veil.classList.remove('saved');
    veil.active = true;

    // Simulate a long running async task
    const interval = setInterval(() => {
      progress.value += 5;
      
      // Show saved state when it reaches 100%
      if (progress.value >= 100) {
        clearInterval(interval);

        veil.classList.add('saved');

        // Automatically dismiss after a moment
        setTimeout(() => veil.active = false, 1000);
      }
    }, 50);
  });
</script>

<style>
  #veil__progress {
    ichabod-veil {
      max-width: 360px;

      &.saved {    
        ichabod-progress {    
          --indicator-color: var(--ichabod-constructive-fill-mid);
        }

        ichabod-icon[name="check"] {
          color: var(--ichabod-constructive-fill-mid);
        }

        .message {
          display: none;
        }
      }

      &:not(.saved) {
        ichabod-icon[name="check"] {
          display: none;
        }
      }
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    ichabod-progress {
      --track-size: .5rem;
      --track-color: #0002;
      max-width: 300px;

      ichabod-icon {
        font-size: 5rem;
        stroke-width: .15rem;
        color: var(--ichabod-primary-fill-mid);
      }
    }

    .message {
      font-size: 1rem;
      color: var(--ichabod-text-muted);
    }
  }
</style>
```