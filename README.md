# Guess CPU

A browser quiz about desktop processors, from the 486 to today.

Each round hides one chip behind four clues that get easier as you go:

| Clue | Worth |
| --- | --- |
| A little-known fact | 4 points |
| Specs | 3 points |
| A photo with the model name covered | 2 points |
| The socket | 1 point |

You get one guess per chip. A game is five random chips, so the top score is 20. Your best score is saved in your browser.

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

`DECOYS` in the same file are wrong answers that appear in the guess list and never come up as a question. Leave out chips that are nearly identical to an answer.

## Credits

Photos are from Wikimedia Commons. Each one is credited in the page footer and in `cpus.js`. They have been cropped and resized, one has had its contrast raised, and the quiz versions have their markings covered. The edited versions are shared under the same licence as the original.

The fonts are Kanit and Archivo, both under the SIL Open Font License (see `fonts/`).

This is a fan-made quiz, not affiliated with any processor maker.
