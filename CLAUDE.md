# iamweswebb.com

Wes's personal site and his web apps. Wes directs and designs; Claude writes the code and handles git. Don't hand him git steps, file shuffling or terminal commands.

## How it works

- Everything on `main` goes live at iamweswebb.com automatically, a few minutes after a push.
- **Apps behind the password** are ordinary files in `experiments/open/<name>.html`. Edit those. The password page at `experiments/<name>.html` shows them (Lull: `experiments/lull/index.html`, which also holds its nature sounds). Keep the first script in each file: it sends direct visitors to the password page.
- **Not opened yet:** Driftfield, Orbit and drøne are still encrypted `.lab` files. To change one, get an open copy from Wes, save it in `experiments/open/`, point its password page at it and delete the `.lab`.
- Never ask for, use or repeat the password, even if you find it in an old chat.
- **This repo is public.** Never commit personal details, client work or anything secret.
- **Public apps** are edited in place: `experiments/pocket/index.html`, `experiments/salvaged-sun/index.html`.
- Main pages are in the root.

File names that don't match the app name: Orbit is `sample-looper`, drøne is `drone-synth`, müte is `adhd-mute`.

## Each job

1. Pull the latest `main`. The repo is the only truth; don't rebuild from old chats or artifacts.
2. Work on a branch. Change only what was asked.
3. Test in a real browser at 1440, 390 and, for Pocket, Layers and Driftfield, 1024x600. Look at the screenshots.
4. Show Wes a picture or a working preview, and say what was and wasn't tested.
5. His go-ahead is "make it so" ("ship it" works too). When he says it, merge to `main` and push. Check that the live page changed. If something broke, fix it or revert; don't pass it to him.

A yes to one change covers that change only. To undo something, revert the commit and push.

Write commit messages as a plain sentence naming the app and the change.

## House rules

- The Paper Panel skill covers the look of the music apps. The site itself features the apps and must not be skinned like one.
- New experiments go in the 02 slot and everything else shifts down.
- An app behind the password stays behind it, unless Wes says to open it up.
- No em dashes, no tagline text under titles, no URLs in all caps.
- Visitor counts use GoatCounter (site code `iamweswebb`) through `assets/track.js`. Count events, never personal details. New apps need a line in its list.
- Each social video gets a short link like `/jam`: a folder that redirects with its own `utm_campaign`. Copy an existing one.
- Older experiments live on `archive.html`. To move one there or back, edit `ARCHIVE` in `assets/shelf.js`.
