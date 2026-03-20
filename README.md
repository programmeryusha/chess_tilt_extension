# Chess Tilt Detector

A lightweight Chrome extension that tracks consecutive losses on chess sites and reminds you to take a break when tilt is likely.

## Features

- Supports:
  - `chess.com`
  - `lichess.org`
- Detects game outcomes from each site's game result UI
- Tracks your current loss streak across page navigation using extension storage
- Shows an alert after 3 consecutive losses

## How It Works

- The extension injects `content.js` on supported chess domains.
- It detects your board orientation (white/black).
- After each finished game, it determines whether you lost, won, or drew.
- Losses increment the streak.
- Wins/draws reset the streak.
- At streak `> 2` (3 losses), it alerts you and resets the counter.

## Installation (Developer Mode)

1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions`.
3. Enable **Developer mode** (top-right).
4. Click **Load unpacked**.
5. Select this project folder.

## File Structure

- `manifest.json` - Extension configuration (Manifest V3, permissions, content script matches)
- `content.js` - Game result detection and tilt logic for Chess.com and Lichess

## Permissions

- `storage`: used to persist `lossStreak` so the streak survives page changes/reloads.

## Notes

- This project currently uses browser `alert()` for notifications.
- Detection depends on site DOM classes/text and may need updates if Chess.com or Lichess changes their UI.

## Version

Current version: `1.0`

## License

No license specified yet. Add a `LICENSE` file (for example MIT) if you plan to open-source this publicly.
