# 🍰 Craveblisss Bakery

A cute dessert game that runs in any modern browser. Bake for your customers, climb a world made of sweets, and relax in a 3D dessert café.

### ▶️ [Play now](https://cravebliss.github.io/bakery/)

No download, no login. Works on phones, tablets and computers.

<p align="center">
  <img src="docs/bakery.jpg" alt="The bakery: two customers with their orders above their heads, the baker and the cat oven" height="420">
</p>

| Dessert Obby | Mukbang Café |
| --- | --- |
| ![Climbing a strawberry world in the Endless Dessert Tower](docs/obby.jpg) | ![The brick café in Craveblisss Town](docs/cafe.jpg) |

---

## 📖 Contents

- [Three games in one](#-three-games-in-one)
- [How to play](#-how-to-play)
- [Controls](#-controls)
- [Install it on your phone](#-install-it-on-your-phone)
- [Saved progress](#-saved-progress)
- [Run it on your computer](#-run-it-on-your-computer)
- [Project files](#-project-files)
- [Built with](#-built-with)
- [Problems and fixes](#-problems-and-fixes)

---

## 🎮 Three games in one

### 🧁 1. The Bakery

Run your own little bakery and keep every guest happy.

- **50 levels**, with 4 days in each level and 4 guests a day
- **87 desserts**, from doughnuts and brownies to Rasmalai Cake, Kunafa and Tiramisu
- **6 shops**, from the Little Home Bakery to the Magical Chocolate Patisserie
- **Orders above every head**, so you always know what to make
- **Up to 3 guests at once** in later levels
- **5 upgrades**: faster oven, faster mixer, speedy shoes, double oven and a prettier shop
- **5 helper pets**, each with its own skill:

| Pet | What it does |
| --- | --- |
| 🐶 Biscuit the Puppy | Mixes much faster |
| 🐰 Mochi the Bunny | Adds one ingredient for you |
| 🐼 Oreo the Panda | Gives you more time to take desserts out of the oven |
| 🐧 Waffle the Penguin | Adds one decoration for you |
| 🐲 Ember the Dragon | Bakes much faster |

### 🗼 2. Dessert Obby

A 3D obstacle course made of sweets, with a soft and relaxing mood.

- **13 places to climb**, such as Milk Chocolate Kingdom, Donut Wonderland, Ice Cream Galaxy and Royal Dessert Castle
- **Endless Dessert Tower**, with 50 stages in every world
- **Satisfying things to step on**: piano keys, honeycomb, squishies, popping toys, melting ice cream sticks and giant cakes
- **Relax mode**, with no timer and no losing
- **Checkpoints**, so a fall never sends you back to the start

### ☕ 3. Mukbang Café

Walk around Craveblisss Town, sit down in the café and enjoy a dessert feast.

- **154 things on the menu** in 11 groups, including brownies, cakes, donuts, ice cream and drinks
- Soft eating sounds for a calm ASMR feeling
- A photo button to save your favourite moments

---

## 👩‍🍳 How to play

Every bakery order has five steps:

1. **Pick** the dessert the guest is thinking about.
2. **Mix** the right ingredients.
3. **Bake** it, and take it out while the marker is in the green zone.
4. **Decorate** it with the toppings the guest asked for.
5. **Serve** it before the guest runs out of patience.

Serve at least 3 of the 4 guests to finish a day. On 3-guest challenge days, serve all 3 challenge guests.

> 💡 **Tip:** when several guests are waiting, the green cloud shows the order you are making now. Tap another guest to switch.

---

## 🕹️ Controls

| Action | Phone or tablet | Computer |
| --- | --- | --- |
| Bakery | Tap | Click |
| Walk (Obby and Café) | Drag on the left side | `W` `A` `S` `D` or arrow keys |
| Look around | Drag on the right side | Drag with the mouse |
| Run (Café) | Run button | Hold `Shift` |
| Jump | Jump button | `Space` |
| Use or touch something | Tap it | `E` |
| Café menu | Menu button | `M` |
| Pause (Obby) or settings (Café) | Button on the screen | `Esc` |

In the Obby, jump again in the air for a double jump.

Volume, graphics quality and other choices are in the settings.

---

## 📱 Install it on your phone

You can add the game to your home screen and open it like an app.

- **Android (Chrome):** open the game, tap **⋮**, then **Add to Home screen** or **Install app**.
- **iPhone (Safari):** open the game, tap **Share**, then **Add to Home Screen**.

After you have opened it once, the game can also start without internet.

---

## 💾 Saved progress

Your progress is saved automatically in your browser. There is no account.

- It stays on the same device and in the same browser. It does not move to another phone.
- Clearing the browser's site data can delete it.
- Private or incognito windows forget it when they close.

---

## 💻 Run it on your computer

There is nothing to install or build.

```bash
git clone https://github.com/cravebliss/bakery.git
cd bakery
python -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

You can also double-click `index.html`. Installing the game as an app only works from a web address.

---

## 📂 Project files

| File | What it is for |
| --- | --- |
| `index.html` | The whole game in one file, with the 3D parts built in |
| `obby3d*.js` | Dessert Obby: movement, worlds, characters and the tower |
| `cafe*.js` | Mukbang Café: town, food, menu, people and sounds |
| `three.min.js` | The three.js 3D library |
| `sw.js` | Lets the game start without internet |
| `manifest.webmanifest`, `icons/` | App name and icons for the home screen |
| `docs/` | Pictures used on this page |

The 3D files are also copied inside `index.html`. Changing only a separate `.js` file does not change the game.

---

## 🛠️ Built with

- HTML, CSS and JavaScript, with no framework
- [three.js](https://threejs.org/) r128 for 3D (MIT licence)
- Web Audio for sound
- GitHub Pages for hosting

---

## ❓ Problems and fixes

| Problem | Try this |
| --- | --- |
| I still see the old version | Close the game completely and open it again |
| No sound | Turn up the media volume, check the Sound button, then tap the screen once |
| It feels slow | Choose a lower graphics quality in the settings |
| The 3D games do not open | Update your browser |

Found a bug or have an idea? [Open an issue](https://github.com/cravebliss/bakery/issues) and say which phone and browser you use.

---

<p align="center">Made with 🤎 and a lot of chocolate by <b>Craveblisss</b></p>
