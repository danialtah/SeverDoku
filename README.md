# SeverDoku

Sudoku on a retro office terminal. The numbers are restless, and you work in shifts.

It began with a small moment in *Severance*: Mark S. recognizes a drawing of a sudoku, even though innies shouldn't remember anything from outside work, a hint that severance isn't as clean as it looks. It's also a tribute to the show's strangely timeless design, where soft teal numbers drift on a calm screen, filling tidy bins and a progress percentage for work no one understands.

**Play it:** https://severdoku.vercel.app (best viewed full screen)

![A sudoku grid glowing on a blue office terminal screen](public/cover.png)

## How to play

### The rules you know
Fill the grid so that every row, every column and every 3×3 box holds the digits 1 to 9 exactly once.

### Placing digits
Select a cell, then press a number on the keypad or your keyboard. Press the same number again to remove it, or use **Erase**. **Undo** takes back your last move. Digits that came with the file have a small bracket in the corner of their cell and can't be changed.

### Notes
Turn on **Notes** to pencil in possibilities. Digits then go into the cell as small marks instead of answers, and empty cells show a dashed outline so you know the mode is on. When you place a real digit, its marks clear from the same row, column and box.

### Mistakes
A digit that clashes with another in its row, column or box shakes, turns red and is underlined.

### Finishing a box
When a 3×3 box is complete and correct, its digits fly into the matching bin at the bottom of the screen. They stay on the board, dimmed and locked, because you still need them. A full box with a mistake in it won't drop: its bin turns red until you fix it.

### The clock
Choose a 5 or 10 minute shift, or no timer. The hardest level allows 5 minutes only. The clock starts on your first move. If it runs out, management will hear about it.

### Rewards
Finishing a box that started mostly empty gives you time back, and more on harder levels. Other rewards are random: a little extra time, a digit filled in by a colleague, or a perk of no practical value.

### When a shift ends
Whether you finish, run out of time or clock out early, you can **Try again**, open a **New file**, or **Leave a message** for whoever comes in next. If you leave a message after running out of time or clocking out, the next shift picks up the same file: your placed digits stay, but your notes are wiped.

### Settings
- **Level:** Gentle, Steady or Stern, from more starting digits to fewer.
- **Timer:** 5 min, 10 min or off.
- **Number motion:** the digits drift and react to your cursor. Turn this off for a perfectly still board. The game also respects your device's reduced-motion setting.

### Keyboard
Arrow keys move, <kbd>1</kbd> to <kbd>9</kbd> place, <kbd>N</kbd> toggles notes, <kbd>Backspace</kbd> erases, <kbd>Ctrl</kbd> or <kbd>⌘</kbd> + <kbd>Z</kbd> undoes.

## Inspiration
While rewatching Severance I noticed that Mark S. somehow recognized a drawing of sudoku despite innies theoretically not being able to remember anything from their life outside of work. I thought that was a very fun writing choice, having something so benign the viewer wouldn’t think to question it actually reveal severance itself isn’t a very black and white process.

I also found myself obsessing over the design of Severance. It seems to take place out of time as we know it. Characters have smartphones but drive cars that seem to be out of the 90s, their computers are chunky cream-colored computers that evoke the iMac but come with trackballs and stubby keyboards, and sit on low cubicle desks. There's the green office carpet in a cavernous white room at the end of endless, identical hallways that all lead to bizarre rooms that seemingly have no cohesion within the company. The screens share that unsettling calm, with soft teal numbers drifting on black, tidy little bins and a progress percentage that rewards work no one understands, so the whole world feels gentle and orderly while it hides how sinister it is. I fell in love with the design of the world and wanted to pay tribute to it with this little game dedicated to the moment I realized something was up.

It is an unofficial fan project, not affiliated with any studio or company, and uses no names, logos or assets from the show.

## Running it locally
It's plain HTML, CSS and JavaScript with no build step. Serve the `public` folder with any static server, for example:

    npx serve public

Then open the address it prints. (Opening `index.html` straight from disk won't work, because the game uses JavaScript modules.)
