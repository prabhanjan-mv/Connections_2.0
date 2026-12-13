# Connections 2.0

A browser-based recreation of the word-grouping puzzle game with a custom board builder and zero-backend link sharing.

[🔗 Live Demo](https://prabhanjan-mv.github.io/Connections_2.0/)

![App Demo](Coming Soon)

## About

I recreated the classic word-grouping puzzle game from scratch with added functionality that lets players go beyond the standard daily board. While keeping the core mechanics intact, I built a custom puzzle creator that lets anyone design their own 4x4 categories and generate a shareable link to challenge friends—encoding the entire puzzle directly into the URL without needing a backend or database. It works smoothly across both desktop and mobile screens.

*Built 100% by hand from scratch without frameworks or libraries—focusing on clean DOM manipulation, game state management, and URL parameter encoding.*

## How It Works

* **Play Mode:** Select 4 words at a time to uncover the 4 hidden categories before running out of your 4 allowed mistakes.
* **Custom Board Creator:** Input your own 4 categories with 4 words each through the built-in editor to craft personalized puzzles.
* **Instant Link Sharing:** Generate a unique URL that packages your custom board data directly into the link, allowing friends to load and play your exact puzzle in one click.

## Tech Stack

* **HTML5**
* **CSS3**
* **Vanilla JavaScript**

## Roadmap

- [ ] Auto-fill generator for single-player sessions with random categories
- [ ] Partial board auto-fill when a creator only inputs one or two custom groups

## Running Locally

1. Download or clone this repository.
2. Open `index.html` directly in any web browser.
