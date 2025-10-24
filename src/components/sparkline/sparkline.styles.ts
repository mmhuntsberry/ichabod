import { css } from 'lit';

export default css`
  :host {
    --fill-color: var(--ichabod-primary-fill-soft);
    --line-color: var(--ichabod-primary-stroke-mid);
    --line-width: 1.5px;

    display: inline-block;
    aspect-ratio: 4 / 1;
    width: auto;
    height: 1em;
    vertical-align: middle;
  }

  :host([trend='negative']) {
    --fill-color: var(--ichabod-destructive-fill-soft);
    --line-color: var(--ichabod-destructive-stroke-mid);
  }

  :host([trend='neutral']) {
    --fill-color: var(--ichabod-neutral-fill-soft);
    --line-color: var(--ichabod-neutral-stroke-mid);
  }

  :host([trend='positive']) {
    --fill-color: var(--ichabod-constructive-fill-soft);
    --line-color: var(--ichabod-constructive-stroke-mid);
  }

  :host([appearance='line']) {
    --fill-color: transparent !important;
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;

    &:dir(rtl) {
      transform: scaleX(-1);
    }
  }
`;
