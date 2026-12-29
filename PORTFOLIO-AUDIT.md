# Portfolio review

## Loading and reliability · 29 December 2026

- **First visit** — A slow theme effect used to delay the header and car scene. The theme switch now works independently. A still of the car provides an immediate link to the portfolio while the scene loads. Direct section links, reduced motion and data saving bypass both intro downloads.
- **Stable layout** — Before the interactive card appears, the HTML already includes the role, profile caption and achievement links. The name, action buttons and portrait kept their positions at 320, 390 and 1280 pixels in local Edge with the shared runtime delayed.
- **Slow connections** — A section taking more than half a second to download shows its basic content while it waits. The QR encoder loads when a visitor requests a code. If the first request fails, visitors can go back to copy the address or retry.
- **Images** — The two project thumbnails total 33,410 bytes, down from 796,899 bytes for the two full screenshots. The full PNGs load inside the case studies. The car preview uses the existing scene in a WebP file selected for the viewport.

On a local Edge visit at 1280 × 800 with reduced motion, the recorded resource bodies fell from 1,997 KiB to 927 KiB. These figures sum same-origin resource entries 1.5 seconds after load, excluding the HTML document. They describe this test only. The animated WebGL scene and internet connection time are outside this comparison.

## Navigation and accessibility · 27 December 2026

The priority was to keep the portfolio usable when a connection drops, a section loads late, or a visitor uses a keyboard. The car scene, animated background, stack spiral, section order and visual theme are unchanged.

### Findings and fixes

| What went wrong | What changed | How to check |
| --- | --- | --- |
| A connection warning covered the page. A failed section download could leave a blank area. | A small status message keeps loaded content available. Six sections have basic HTML content, a retry button on failure and automatic retry on reconnect. | Block a section bundle, visit that section and try its links. Unblock it and retry or reconnect. |
| The selected command could scroll out of view. Searching for “research” selected About. | Matching titles take priority over descriptions. Arrow keys keep the selected result visible and announce it to assistive technology. | Open the menu with Ctrl+K or ⌘K. Move down the list, then search for “research” and press Enter. |
| The navigation highlight could lag behind after sections resized. | The header and side navigation now use the same current section and expose it through `aria-current`. | Visit section links and scroll back up after the interactive content loads. |
| Keyboard focus stayed behind Share. Shared links could include a visitor’s query string. | Share and command search use native dialogs. Sharing uses the public portfolio address. | Open Share, try Tab, open the QR view and close with Escape. Check focus returns to the trigger. |
| It was hard to read individual activity days without a mouse. | Both calendars support touch and a single keyboard stop per calendar. Hidden activity controls stay out of the tab order. | Tap a day or use Up and Down for days, Left and Right for weeks, and Home and End for the first and last dates. |
| Tabs and validation messages were difficult to reach by keyboard. | Hero and project tabs support arrow keys, Home and End. The contact form focuses the first invalid field and associates each error with its field. | Switch tabs using the keyboard. Try an empty form and correct the highlighted fields in order. |
| Parts of the name could disappear with reduced motion or be hard to read without scripts. | The name is readable immediately in both cases. | Reload with reduced motion, then separately with JavaScript off. |

## Verification and limits

Run `npm run build` and `npm test` before publishing. The repository tests cover assets, DOM behavior, loading failures and interactive components. The browser review used local Microsoft Edge with desktop and emulated mobile viewports, plus automated axe checks. Contact delivery responses were simulated so the tests sent no email. Physical devices and inbox delivery remain unverified.

The Codeforces and Kaggle contact links still open their platform homepages. Replace them when verified personal profile URLs are available.
