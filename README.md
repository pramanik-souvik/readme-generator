# GitHub README Generator

![License](https://img.shields.io/badge/license-Unlicense-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

A browser-based tool for building a `README.md` for your GitHub project. Fill in a form, watch the README render next to it, then copy it or download the file. There is no build step and no backend: it is a single HTML page.

**[Live demo](https://pramanik-souvik.github.io/readme-generator/)**

## Interface

**Dark theme**

![README Generator, dark theme](screenshots/dark-theme.png)

**Light theme**

![README Generator, light theme](screenshots/light-theme.png)

The left panel holds the form. The right panel shows the rendered README as you type, with buttons to copy the Markdown or download it as `README.md`. Use the theme picker in the top right to switch between Dark, Light, Blue and Green.

## Features

- **Live preview:** the README renders as you type
- **Project sections:** title, description, features (one per line), installation, usage, contribution guidelines
- **Technology picker:** a searchable multi-select with 27 languages and libraries (Python, PyTorch, React, Rust, Spring Boot and more). Each one becomes a badge
- **License badge:** MIT, Apache 2.0, GPL v3, BSD 3-Clause or the Unlicense
- **Screenshot and live demo links** embedded in the README
- **Contact section** built from your name, GitHub username and email
- **Copy to clipboard**, or **download** as `README.md`
- **Four themes:** Dark, Light, Blue, Green

## Getting Started

You don't need to install anything. Use the [live demo](https://pramanik-souvik.github.io/readme-generator/), or clone the repo and open the page:

```bash
git clone https://github.com/pramanik-souvik/readme-generator.git
cd readme-generator
open index.html        # macOS. On Windows use: start index.html, on Linux: xdg-open index.html
```

You can also serve it locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

> An internet connection is needed, because Marked.js, Choices.js and Font Awesome load from a CDN.

## Usage

1. Fill in the project details in the **Project Information** panel.
2. Pick the technologies you used and a license.
3. Check the **README Preview** panel on the right. It updates as you type, and **Generate README** rebuilds it and scrolls to it.
4. Click **Copy to Clipboard** or **Download README.md**.
5. Click **Reset Form** to start over.

## Project Structure

```
readme-generator/
├── index.html           # Page layout and form
├── assets/
│   ├── css/style.css    # Layout and the four themes (CSS variables)
│   └── js/script.js     # Markdown generation, preview, copy and download
└── screenshots/         # Images used in this README
```

## Built With

- **HTML5, CSS3, JavaScript (ES6)**, with no framework
- [Marked.js](https://github.com/markedjs/marked) renders the Markdown preview
- [Choices.js](https://github.com/Choices-js/Choices) powers the searchable technology multi-select
- [Font Awesome](https://fontawesome.com/) provides the icons
- [Devicon](https://devicon.dev/) and [Shields.io](https://shields.io/) provide the technology logos and badges

## Contributing

Issues and pull requests are welcome. To add a technology, add an `<option>` to the `#technologies` select in `index.html` and its logo URL to the `techLogos` map in `assets/js/script.js`.

## Author

- **Name:** Souvik Pramanik
- **GitHub:** [pramanik-souvik](https://github.com/pramanik-souvik)
- **Email:** souviksp.a2z@gmail.com

## License

This project is released into the public domain under [the Unlicense](LICENSE).
