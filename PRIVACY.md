# Privacy

Cut Picture is designed to process images locally in the browser.

## Image Data

- Selected images are decoded with browser APIs on the user's device.
- Image pixels are drawn to in-memory canvas elements.
- PNG tiles and ZIP archives are created locally.
- The application does not upload images, filenames, or generated tiles.
- Temporary object URLs are revoked after loading or downloading.

Closing or refreshing the page clears the selected image and generated tiles.

## Stored Preferences

The application stores only row count, column count, theme, and language in
browser local storage under the key `cut-picture:settings`. It does not set
cookies or use user accounts. The Google services described below may set
their own cookies.

Clearing site data in the browser removes these preferences. Browsers may also
block or discard local storage in private browsing modes.

## Network Requests

The deployed app loads its JavaScript, CSS, and selected language dictionary
from the same GitHub Pages site. Runtime dependencies are included in the
production bundle. Apart from the analytics and advertising tags described
below, the app does not contact third-party services.

GitHub Pages may process standard request metadata, such as IP address and user
agent, under [GitHub's Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-privacy-statement).
Badges displayed on the GitHub README are repository documentation and are not
loaded by the image cutter itself.

The footer includes an external Buy Me a Coffee link. No request is sent to
that service unless the link is opened; its own privacy policy applies after
leaving the app.

## Analytics and Advertising

The deployed app loads Google Analytics through
`https://doctorlai.github.io/ga.js`, which starts Google Tag Manager on HTTPS
pages, and Google AdSense from `pagead2.googlesyndication.com`. Google may
receive the page address, including the shared settings in its query string,
along with IP address, browser and device details, page interactions, and ad
events. These services may set cookies or use similar identifiers under
[Google's Privacy Policy](https://policies.google.com/privacy) and
[How Google uses information from sites or apps that use our services](https://policies.google.com/technologies/partner-sites).
They do not receive images, filenames, or generated tiles from the app.

## Questions

Open a GitHub issue for general privacy questions without including personal or
sensitive data. Use the private process in [SECURITY.md](SECURITY.md) for a
potential vulnerability.
