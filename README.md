# Wall Clash

A two-team browser battle game where Blue and Red each have a base, a center wall blocks the battlefield, and players spawn soldiers and tanks.

## Play locally

1. Download or clone the repository:
   ```bash
   git clone https://github.com/Shae-Shae13/wall-battle-game.git
   cd wall-battle-game
   ```
2. Open `index.html` in a browser.

Alternatively, run a local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## How to play

- Blue spawns troops on the left; Red spawns troops on the right.
- Soldiers cost 50 gold and tanks cost 120 gold.
- Gold automatically increases by 8 for each team every second.
- Troops stop at the wall, fight enemy troops, and reach the opposing base by going around the wall.
- Reduce the enemy base health to 0 to win.

## GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings** → **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. Wait a few minutes and open the Pages URL shown by GitHub.
