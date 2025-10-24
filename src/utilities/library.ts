let libraryPath = '';

/** Sets the library's asset path to the specified directory or URL. */
export function setLibraryPath(path: string) {
  libraryPath = path;
}

/**
 * Gets the library's assets path.
 *
 * The asset path is used to load assets such as icons and images. By default, Ichabod will look for a script ending in
 * "ichabod.js" and guess the asset path relative to the script's location. This "just works" for most users but, if
 * you're bundling the library, you'll need to copy the `assets` folder into your app and point this to that location.
 *
 * The easiest way is to provide a `data-ichabod` attribute on any element in the DOM.
 *
 * @example
 *
 *  <html data-ichabod="/path/to/assets">
 *
 * @param subpath - An optional path to append to the base path.
 */
export function getLibraryPath(subpath = '') {
  if (!libraryPath) {
    const ichabodEl = document.querySelector('[data-ichabod]');

    if (ichabodEl?.hasAttribute('data-ichabod')) {
      // Use data-ichabod to get the root-relative URL
      const rootRelativeUrl = new URL(ichabodEl.getAttribute('data-ichabod') ?? '', window.location.href).pathname;
      setLibraryPath(rootRelativeUrl);
    } else {
      // Use the path to ichabod.js or ichabod.loader.js
      const scripts = [...document.getElementsByTagName('script')] as HTMLScriptElement[];
      const ichabodScript = scripts.find(script => {
        const src = script.src.split('?')[0];
        return src.endsWith('ichabod.js') || src.endsWith('ichabod.loader.js');
      });

      if (ichabodScript) {
        const path = String(ichabodScript.getAttribute('src'));
        setLibraryPath(path.split('/').slice(0, -1).join('/'));
      }
    }
  }

  // Return the asset path without a trailing slash and append the subpath
  return libraryPath.replace(/\/$/, '') + (subpath ? `/${subpath.replace(/^\//, '')}` : ``);
}
