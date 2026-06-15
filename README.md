# GlyCockatiel — Lab Bench Reference

A small static website holding reagent recipes and protocols for biochemistry
experiments. Built as plain HTML + JavaScript, hosted on GitHub Pages.

## Structure

- `index.html` — page shell, styling, and the renderer.
- `experiments/` — one JavaScript file per experiment (the content lives here).
- `assets/` — images (logo).
- `CLAUDE.md` — full maintenance guide, including how to add a new protocol.

## Add a new protocol

1. Copy a file in `experiments/` to `experiments/<new-key>.js` and edit the data.
2. Add `<script src="experiments/<new-key>.js"></script>` to `index.html`.

See `CLAUDE.md` for the data format and details.

## Preview locally

Double-click `index.html` — no server required.

## Publish on GitHub Pages

1. Create a GitHub repository and push these files.
2. Repo **Settings → Pages** → Source: your default branch, folder: `/ (root)`.
3. The site publishes at `https://<username>.github.io/<repo>/`.
