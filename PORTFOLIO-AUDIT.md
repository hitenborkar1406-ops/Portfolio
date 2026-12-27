# Portfolio review · 27 December 2026

The priority was to keep the portfolio usable when a connection drops, a section loads late, or a visitor uses a keyboard. The car scene, animated background, stack spiral, section order and visual theme are unchanged.

## Findings and fixes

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
