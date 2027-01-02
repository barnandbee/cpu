# Guess CPU

A browser quiz about desktop processors, from the 386 to today. Play it at https://barnandbee.github.io/cpu/

Each round hides one chip behind five clues that get easier as you go:

| Clue | Worth |
| --- | --- |
| A little-known fact | 5 points |
| Specs | 4 points |
| A photo with the model name covered | 3 points |
| The generation it belongs to | 2 points |
| The socket | 1 point |

There are two modes, each with its own best score:

- **All of History** picks from every chip, from the 386 to now.
- **Today Mode** only uses chips still sold new. The guess list is cut down to match.

You get one guess per chip. A game is five random chips, so the top score is 25. Best scores are saved in your browser.

## Computerland

Every point also earns one coin, and every chip you name is yours to keep. Computerland is the shop where you spend the coins on the rest of a PC: a case, a motherboard, a drive and so on. A basic PC costs 10 coins. Chips are never for sale.

A chip needs a motherboard that takes its socket. There are six boards, one for each era, and one expensive board that takes everything. Coins, chips and your PC are saved in your browser.

The parts are in `parts.js`, with a note at the top on how to add one. If you add a chip with a new socket to the quiz, add that socket to a board's `fits` list too.

## Player card and save codes

Players can set a name and pick one of six chip faces (`FACES` in `player.js`). The same page makes a save code, which holds the name, picture, coins, chips, PC and best scores. Pasting it on another device copies everything across. Nothing is sent to a server.

Codes store chips by their `id` number and parts by their `id`, so never change or reuse an id once it is live.

## How the clues work

Where a chip's model number is its clock speed (Pentium 133, Duron 600), the speed is held back until the last clue.

## Running it

There is no build step. Open `index.html`, or serve the folder:

    python3 -m http.server

To publish it, go to Settings → Pages, choose "Deploy from a branch", and pick the branch and the root folder.

## Adding a chip

1. Add an entry to `CPUS` in `cpus.js`, copying the shape of the others. `aka` holds extra words the search box should match.
2. Add two images to `img/`: `NNq.webp` with the name covered, and `NNa.webp` with it showing. Use a number for the file name so it gives nothing away.
3. Write `alt` text that describes the chip without naming it.
4. Fill in `credit` with the photographer, source page and licence.
5. If the chip is still sold new, add `"today": true`. Remove that line when it goes off sale. This works for `DECOYS` too.

`DECOYS` in the same file are wrong answers that appear in the guess list and never come up as a question. Leave out chips that are nearly identical to an answer.

## Credits

Photos are from Wikimedia Commons. Each one is credited in the page footer and in `cpus.js`. They have been cropped and resized, one has had its contrast raised, and the quiz versions have their markings covered. The edited versions are shared under the same licence as the original.

The fonts are Kanit and Archivo, both under the SIL Open Font License (see `fonts/`).

This is a fan-made quiz, not affiliated with any processor maker.
