# falsifiability.fyi

A one-page guide to a simple idea, with surprising depth: if nothing could prove a claim wrong, it tells you nothing about the world.

Live at <https://falsifiability.fyi>.

## Found a mistake?

[Open a correction](https://github.com/CycleFive/falsifiability/issues/new?template=correction.yml). Quote the sentence, say what it should say, and cite a source if you can. You can also email <falsifiability@cyclefive.xyz>.

## Layout

- `static/index.html`: the page itself, a single self-contained HTML file.
- `content/index.md`: the same page as Markdown. Edit both when the text changes.
- `src/worker.js`: a Cloudflare Worker that serves the static assets and answers `Accept: text/markdown` with the Markdown copy (with `Vary: Accept`).
- `wrangler.jsonc`: Worker config and the custom domains.

## Build and deploy

```sh
npm install
npm run build    # static/ -> public/, then serve-the-source emits public/index.md
npm run deploy   # build, then wrangler deploy
```

[serve-the-source](https://github.com/cycle-five/serve-the-source) mirrors `content/` into `public/` so agents and scripts can read the source:

```sh
curl -H 'Accept: text/markdown' https://falsifiability.fyi/
curl https://falsifiability.fyi/index.md
```

## License

The page, its Markdown copy and the code are dedicated to the public domain under [CC0 1.0](LICENSE).

---

Generated with Claude by Lothrop @ [Cycle Five Syndicate](https://cyclefive.xyz).
