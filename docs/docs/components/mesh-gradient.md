---
title: Mesh Gradient
layout: component
---

```html {.example}
<div id="mesh__overview">
  <!-- This generates a mesh gradient -->
  <ichabod-mesh-gradient 
    style="--gradient-color: #f97316; --brightness: 40;"
    complexity="3" 
    seed="75"
  >
    <h2>A Purrfect Mesh</h2>
    <p>Text colors automatically adjust to ensure readability</p>
  </ichabod-mesh-gradient>

  <!-- Everything below is code for the demo -->
  <div class="row">
    <ichabod-color-input 
      label="Base color"
      value="#f97316"
      swatches="
        #09090b; #71717a; #ef4444; #f97316; 
        #f59e0b; #eab308; #84cc16; #22c55e; 
        #10b981; #14b8a6; #06b6d4; #3b82f6; 
        #6366f1; #a855f7; #d946ef; #ec4899
      "  
      with-input
      with-eye-dropper
      with-clear
    ></ichabod-color-input>

    <ichabod-button>
      <ichabod-icon slot="start" name="reload"></ichabod-icon>
      Random seed
    </ichabod-button>
  </div>

  <ichabod-slider
    label="Complexity"
    min="1"
    max="8"
    value="3"
    with-markers
    with-tooltip
  ></ichabod-slider>

  <ichabod-slider
    label="Brightness"
    min="-100"
    max="100"
    value="40"
    with-tooltip
  ></ichabod-slider>

  <div class="row">
    <ichabod-copy class="copy-html">
      <ichabod-button>
        <ichabod-icon slot="start" name="file-type-html"></ichabod-icon>
        Copy Component HTML
      </ichabod-button>
    </ichabod-copy>

    <ichabod-copy class="copy-css">
      <ichabod-button>
        <ichabod-icon slot="start" name="file-type-css"></ichabod-icon>
        Copy Gradient CSS
      </ichabod-button>
    </ichabod-copy>
  </div>
</div>

<script type="module">
  import { allDefined } from '/dist/ichabod.js';

  const container = document.getElementById('mesh__overview');
  const meshGradient = container.querySelector('ichabod-mesh-gradient');
  const colorInput = container.querySelector('ichabod-color-input');
  const complexitySlider = container.querySelector('ichabod-slider[label="Complexity"]');
  const brightnessSlider = container.querySelector('ichabod-slider[label="Brightness"]');
  const seedButton = container.querySelector('ichabod-button');
  const copyHtmlButton = container.querySelector('.copy-html');
  const copyCssButton = container.querySelector('.copy-css');  

  // Track current values
  let currentValues = {
    color: '#f97316',
    complexity: 3,
    seed: 75,
    brightness: 40
  };

  colorInput.addEventListener('input', () => {
    currentValues.color = colorInput.value;
    meshGradient.style.setProperty('--gradient-color', currentValues.color);
    updateCopyData();
  });

  complexitySlider.addEventListener('input', () => {
    currentValues.complexity = complexitySlider.value;
    meshGradient.complexity = currentValues.complexity;
    updateCopyData();
  });

  brightnessSlider.addEventListener('input', () => {
    currentValues.brightness = brightnessSlider.value;
    meshGradient.style.setProperty('--brightness', currentValues.brightness);
    updateCopyData();
  });

  seedButton.addEventListener('click', () => {
    currentValues.seed = Math.floor(Math.random() * 1000) + 1;
    meshGradient.seed = currentValues.seed;
    updateCopyData();
  });
  
  // Update the copy button's data
  function updateCopyData() {
    copyHtmlButton.data = `
<ichabod-mesh-gradient
  style="--gradient-color: ${currentValues.color}; --brightness: ${currentValues.brightness};"
  complexity="${currentValues.complexity}"
  seed="${currentValues.seed}"
>
  <!-- Your content here -->
</ichabod-mesh-gradient>
  `.trim();

    // Get CSS from the component's rendered styles
    const textColor = meshGradient.style.getPropertyValue('--optimal-text-color') || 'inherit';
    const gradientEl = meshGradient.shadowRoot.querySelector('#gradient');
    const gradientStyle = gradientEl.getAttribute('style') || '';    
    const cssProperties = gradientStyle.trim().replace(/;\s*/g, ';\n  ').replace(/;\n  $/, ';');

    copyCssButton.data = `
.mesh-gradient {
  color: ${textColor};
  ${cssProperties}
}
    `.trim();
  }
  
  await allDefined();

  // Initialize copy data
  updateCopyData();
  </script>

<style>
  #mesh__overview {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;

    ichabod-mesh-gradient {
      height: 300px;
      padding: 2rem;
    }

    ichabod-color-input {
      flex: 1;
    }

    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      align-items: end;
    }
  }
</style>
```

:::info
This component is convenient, but it adds a lot more bytes than the gradient's CSS alone. If you don't need to generate mesh gradients dynamically, you'll get better performance using this generator and copying the gradient's CSS directly into your project.
:::

## Examples

### Setting the color

Set the `--gradient-color` custom property to control the mesh gradient's color.

The text color will automatically adjust to white or black based on the gradient. You can override this behavior by setting the `color` property in your CSS. Within the host element, the `--optimal-text-color` custom property can be used to access this color.

```html {.example .flex-col}
<ichabod-mesh-gradient
  style="--gradient-color: #a447fc; --brightness: 25; height: 250px;"
  complexity="3"
  seed="24"
>
  Light backgrounds get dark text
</ichabod-mesh-gradient>

<ichabod-mesh-gradient
  style="--gradient-color: #461d6d; --brightness: -10; height: 250px;"
  complexity="3"
  seed="75"
>
  Dark background get light text
</ichabod-mesh-gradient>
```

### Providing Content

Content slotted into the mesh gradient will be centered by default. You can target the `::part(content)` selector in your CSS to change how text is displayed.

```html {.example}
<ichabod-mesh-gradient
  style="--gradient-color: #5290f6; --brightness: 24; height: 250px;"
  complexity="8"
  seed="870"
>
  <h2>Beautiful mesh gradient</h2>
  <p>Text is automatically colored based on the background</p>
</ichabod-mesh-gradient>
```

### Brightness Control

Adjust the brightness from -100 (darker) to +100 (lighter). Positive values create a tinted effect, while negative values create a shaded effect.

```html {.example .flex-col}
<ichabod-mesh-gradient style="--gradient-color: #3b82f6; --brightness: 75; height: 250px;" seed="100">
  <p>Lighter (+75)</p>
</ichabod-mesh-gradient>
<ichabod-mesh-gradient style="--gradient-color: #3b82f6; --brightness: 0; height: 250px;" seed="100">
  <p>Original</p>
</ichabod-mesh-gradient>
<ichabod-mesh-gradient style="--gradient-color: #3b82f6; --brightness: -75; height: 250px;" seed="100">
  <p>Darker (-75)</p>
</ichabod-mesh-gradient>
```

### Providing a seed

A random gradient is generated by default, but you can set the `seed` attribute to any number to generate the same gradient every time.

```html {.example .flex-col}
<ichabod-mesh-gradient seed="42" style="--gradient-color: #9B59B6; height: 250px;"></ichabod-mesh-gradient>
<ichabod-mesh-gradient seed="42" style="--gradient-color: #9B59B6; height: 250px;"></ichabod-mesh-gradient>
<!-- These two will look identical -->
```

### Complexity

You can control the number of gradient layers with the `complexity` property.

```html {.example .flex-col}
<ichabod-mesh-gradient complexity="2" style="--gradient-color: #FF6B6B; height: 250px;" seed="100"></ichabod-mesh-gradient>
<ichabod-mesh-gradient complexity="6" style="--gradient-color: #FF6B6B; height: 250px;" seed="100"></ichabod-mesh-gradient>
<ichabod-mesh-gradient complexity="8" style="--gradient-color: #FF6B6B; height: 250px;" seed="100"></ichabod-mesh-gradient>
```
