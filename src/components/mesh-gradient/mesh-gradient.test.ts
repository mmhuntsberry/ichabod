import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodMeshGradient } from './mesh-gradient.js';

describe('<ichabod-mesh-gradient>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodMeshGradient>(html` <ichabod-mesh-gradient></ichabod-mesh-gradient> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
