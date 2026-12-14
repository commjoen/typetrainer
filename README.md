# Type Trainer

A touch-typing trainer for US QWERTY and Dutch users of the US-International
QWERTY layout. The visual keyboard shows which finger to use for the next key.
Use a physical keyboard; the exercises use the shared US-International key
mapping, not the uncommon Dutch national keyboard layout.

The 26 lessons introduce two characters at a time, beginning with `j` and `f`
on the home row, then the top and bottom rows, numbers and shifted symbols.
Space is available throughout. Exercises start at 120 characters and grow by
four characters per lesson, using available words as soon as possible. Finish within three minutes with
**less than 5%** incorrect keystrokes to unlock the next lesson. Mistakes must
be corrected by typing the highlighted character; each wrong key counts.
Progress is stored locally in the browser.

Choose English or Nederlands independently of the keyboard layout. Changing
language restarts the current exercise; unlocked lessons remain available.
Each lesson revisits every character introduced in earlier lessons.

## Development

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
npm run preview
# In another terminal, with the preview server running:
npm run test:e2e
```

Cypress requires its desktop binary and system dependencies; see the
[Cypress installation guide](https://docs.cypress.io/app/get-started/install-cypress).

## GitHub Pages

In repository settings, set Pages' build and deployment source to **GitHub
Actions**. The workflow tests pull requests and pushes to `main`; after all
checks pass on `main`, it publishes the built static site to Pages. The relative
asset paths also support a project site under `/<repository>/`.
