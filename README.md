# Free AI Toolkit

A lightweight, open-source collection of browser-based writing and prompt utilities for students, creators, freelancers, and developers.

**Current status:** early-stage project. The first release includes four local utilities:
- Social caption idea generator
- YouTube title idea generator
- Extractive text summarizer
- Structured image-prompt builder

## Important technical note

This project does **not** currently connect to a generative AI model. The caption and title tools use simple templates, the summarizer selects representative sentences using word frequency, and the image tool assembles a structured prompt. The website is transparent about these limitations. Model-powered features may be added later behind a secure server-side integration.

## Run locally

No build tools or package installation are required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For a local development server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy with GitHub Pages

1. Push the project to a public GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site.

## Privacy

All current tool processing happens in the browser. No analytics, tracking, or external AI API calls are included. Google Fonts are loaded from Google Fonts; remove the `@import` line in `styles.css` if you want to avoid that external request.

## Contributing

Bug reports, accessibility improvements, tests, documentation updates, and thoughtful feature proposals are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

Released under the MIT License. See [LICENSE](LICENSE).
