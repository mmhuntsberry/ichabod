---
title: Ichabod UI
description: A UI library for the Web with a focus on accessibility, longevity, performance, and simplicity.
layout: splash
bodyClass: with-grid
---

<div class="splash">
<h1 class="ichabod-vh">Ichabod UI</h1>

{% include 'splash-image.njk' %}

<p class="subtitle">A UI library for the Web</p>

<p class="focusing-on">Focusing on accessibility, longevity, performance, and simplicity</p>

<div class="splash-actions">

<ichabod-button href="/docs/" variant="primary" size="xl" pill>
Installation
</ichabod-button>

<ichabod-button href="/components" size="xl" pill>
Browse components
</ichabod-button>

</div>

<ichabod-icon id="more-hint" label="Scroll down" name="chevron-down"></ichabod-icon>
</div>

<div class="below-splash">

<h2 data-no-anchor>What's in the box?</h2>

<ul class="features-grid">
  <li>
    <a class="stretch" href="/components">
      <ichabod-icon name="packages" style="color: #b394f4;"></ichabod-icon><br>
      {{ components.length }} open source, accessible, and interoperable UI components
    </a>
  </li>
  <li>
    <a class="stretch" href="/docs/theming">
      <ichabod-icon name="palette" style="color: #e98d61;"></ichabod-icon><br>
      Modern theme with light and dark mode that can adapt to any brand
    </a>
  </li>
  <li>
    <a class="stretch" href="/docs/restyle">
      <ichabod-icon name="seedling" style="color: #7db664;"></ichabod-icon><br>
      Optional CSS reset for jump-starting new apps with consistent styles
    </a>
  </li>
  <li>
    <a class="stretch" href="/docs/localization">
      <ichabod-icon name="language" style="color: #58acf2;"></ichabod-icon><br>
      Localized components with translations in multiple languages
    </a>
  </li>  
  <li>
    <a class="stretch" href="/docs/css-utilities">
      <ichabod-icon name="tools" style="color: #ee6383;"></ichabod-icon><br>
      A handful of CSS utilities to make common things easier
    </a>
  </li>  
  <li>
    <a class="stretch" href="/docs/ai">
      <ichabod-icon name="sparkles" style="color: #dbb31d;"></ichabod-icon><br>
      Empower AI assistants with ready-to-use component intelligence
    </a>
  </li>  
</ul>

<h2 data-no-anchor>Quick start</h2>

Copy and paste the following code into the `<head>` section of any HTML document. The autoloader will fetch components from the public CDN as you add them to the DOM.

```html
<!-- Ichabod theme + autoloader -->
<link rel="stylesheet" href="{% cdnUrl '/dist/themes/ichabod.css' %}">
<script type="module" src="{% cdnUrl '/dist/ichabod.loader.js' %}"></script>

<!-- Optional CSS reset -->
<link rel="stylesheet" href="{% cdnUrl '/dist/themes/restyle.css' %}">
```

Or you can [import components manually](/docs/#manually-importing) using npm.

<div class="quick-start">
  <ichabod-button size="lg" appearance="outline" pill href="/docs">
    Installation guide
  </ichabod-button>
  
  <ichabod-button size="lg" appearance="outline" pill href="/support">
    Help &amp; Support
  </ichabod-button>
</div>

<img class="whiskers-center" src="/assets/images/whiskers/arms-crossed.svg" alt="Whiskers the mouse standing with arms crossed">

<small class="copyright">
  Ichabod UI is a project of A&nbsp;Beautiful&nbsp;Site,&nbsp;LLC
  &copy;<ichabod-date year="numeric"></ichabod-date>
</small>

</div>