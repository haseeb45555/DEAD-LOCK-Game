# DEAD LOCK

![DEAD LOCK gameplay](DEAD-LOCK-gameplay.jpg)

**DEAD LOCK** is a browser-based first-person shooter made by **Haseeb Ullah**. It runs locally in your browser — no install, no download of the game engine, everything is included.

![DEAD LOCK menu](DEAD-LOCK-banner.jpg) ![DEAD LOCK Container Yard gameplay](DEAD-LOCK-gameplay-container.jpg)

## About

Fight AI enemies across four different maps with real-life named guns, unlockable-style gun skins, kill medals, menu music, and a full game menu with credits. Enemy names include Haseeb, Aryan, Saad, Rumman, Zohaib, Usman, and Hussain.

## Maps

1. **Container Yard** — warehouse, colored containers, ramps, and towers
2. **Football Stadium** — full stadium with pitch, stands, goals, and cover
3. **QUAKE DM6** — the classic deathmatch arena layout with teleporters
4. **Army Base** — military compound with watchtowers, barracks, tank, trucks, and helipads

Switch maps with the **MAP** button in the menu.

## Features

- 9 guns with real-life names: HK416, AN-94, FN FAL, SAR-21, SCAR-H, SIG SG 556, IWI X95, QBZ-95, XM8
- **7 gun skins** for every gun: Gold, Dragon, Anime, Galaxy, Lava, Pakistan, Neon — press **K** or use the **GUN SKIN** menu button
- Kill medals: Double Kill, Triple Kill, and more, with new original medal artwork
- Menu music, credits screen, and custom DEAD LOCK logo
- Orange/black HUD with ammo counter, health bar, compass, killfeed, and minimap
- Bots with navigation on every map

## Controls

| Key | Action |
| --- | --- |
| W A S D | Move |
| Mouse | Look |
| Left mouse | Fire |
| Right mouse | Aim (ADS) |
| Shift | Sprint |
| Space | Jump |
| C / Ctrl | Crouch |
| R | Reload |
| 1 / 2 | Switch weapon |
| K | Change gun skin |
| Tab | Scoreboard |
| Esc | Pause |

## How to Run

1. Copy the `web` folder into the game's `export` folder and choose **Replace all**.
2. Close any old game tab completely.
3. Double-click **RUN-GAME.bat** in the main game folder.

Or run it from a terminal in the game folder:

```bash
python -m http.server 8000 --directory export/web
```

Then open http://localhost:8000 in your browser.

## Credits

**Special Thanks**

- **ARYAN CHISHTI** — for giving the game its name, DEAD LOCK
- **THE CREATOR FROM THE NETHERLANDS** — for the enemy design idea only

**Everything Else**

- **HASEEB ULLAH** — gun mechanics, guns, enemy creation, coding, map design, sound, menu, and everything else
  - GitHub: https://github.com/haseeb45555
  - LinkedIn: https://www.linkedin.com/in/haseeb-ullah-0a64b9351

Third-party map models, textures, and sounds are credited in the `CREDITS-*.txt` files inside the game folder.

## License

The original code in this project is released under the [MIT License](LICENSE-MIT.txt).

MIT covers the original code only. Third-party assets (models, textures, sounds, and other media) remain the property of their respective owners and are not covered by the MIT license. This repository is private and for personal use.
