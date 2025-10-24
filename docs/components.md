---
title: Browse Components
description: Look through some of the best custom elements on the planet.
layout: page
section: components
bodyClass: browse-components with-grid
---

<ichabod-search-list id="component-index" match="fuzzy">
  <ichabod-text-field 
    slot="controller" 
    placeholder="Searching {{ components.length }} custom elements" 
    description="Results will automatically update as you type" 
    type="search"
    pill 
    autofocus 
    with-clear
    class="ichabod-vh-label ichabod-vh-description"
  >
    <ichabod-icon slot="start" name="search"></ichabod-icon>
  </ichabod-text-field>

  {%- for component in components -%}
    <a 
      class="component" 
      href="/docs/components/{{ component.tagName | stripIchabodPrefix}}"
    >
      <p class="name">{{ component.tagName | tagNameToDisplayName }}</p>
      <p class="tag-name"><code>&lt;{{ component.tagName }}&gt;</code></p>
      <p class="summary">{{ component.summary }}</p>
      <div class="badges">
        {%- if component.status == 'experimental' %}[experimental]{% endif %}
        {%- if component.status == 'stable' %}[stable]{% endif %}
        <ichabod-badge>since {{ component.since }}</ichabod-badge>
        {%- if component.superclass.name == 'IchabodFormControlElement' %}[form]{% endif %}
      </div>
    </a>
  {%- endfor -%}

  <ichabod-empty-state slot="empty">
    <img
      slot="illustration"
      src="/assets/images/whiskers/thinking.svg"
      alt="Whiskers the mouse pondering"
      style="width: auto; max-height: 12rem;"
    >
    <p>
      Sorry, nothing like that has been built yet!<br>
      <a href="https://github.com/ichabodui/ichabod/discussions/categories/feature-requests" target="_blank">Ask for it here</a>
    </p>
  </ichabod-empty-state>
</ichabod-search-list>

<style>
  h1.title {
    text-align: center;
  }

  #component-index {
    &::part(items) {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr));
      align-items: start;
      width: 100%;
      margin-block-end: 2rem;
    }

    ichabod-text-field {
      max-width: 460px;
      margin-inline: auto;
      margin-block-end: 3rem;

      &::part(label) {
        margin-inline: auto;
      }
    }

    .component {
      position: relative;
      display: flex;
      flex-direction: column;
      flex: 1 1 auto;
      height: 100%;
      border: var(--ichabod-border-style) var(--ichabod-border-width) var(--ichabod-neutral-stroke-softer);
      border-radius: 1rem;
      background-color: var(--ichabod-paper-color);
      box-shadow: var(--ichabod-shadow-softer);
      font-weight: inherit;
      padding: 1.25rem;
      text-decoration: none;
      color: inherit;
      transition: all 150ms ease-out;

      &:focus-visible {
        outline-offset: calc(-1 * var(--ichabod-border-width));
      }

      @media (hover: hover) {
        &:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: var(--ichabod-shadow-soft);
        }
      }

      .name {
        font-size: 1.25rem;
        font-weight: var(--ichabod-font-weight-bold);
        margin-block-end: 0.25rem;
      }

      .tag-name {
        margin-block: 0;

        code {
          font-size: 0.9375rem;
        }
      }

      .summary {
        margin-block: 0.5rem 1rem;
      }

      code {
        color: var(--ichabod-text-muted);
        background: transparent;
        font-size: 1.125rem;
        white-space: normal;
        padding: 0;
      }

      .badges {
        display: flex;
        gap: .25rem;
        align-items: center;
        margin-top: auto;
      }
    }

    .empty {
      grid-column: 1 / -1;
      padding: 3rem 2rem;
      color: var(--ichabod-text-muted);
      font-size: 1.125rem;
      text-align: center;

      ichabod-icon {
        display: block;
        width: 2rem;
        height: 2rem;
        margin-inline: auto;
        margin-block-end: 0.5rem;
      }
    }
  }
</style>