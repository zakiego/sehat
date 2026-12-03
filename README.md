# sehat

Interactive health explainers in Indonesian, live at https://sehat.zakiego.com.

- `site/` is the static site: the hub (`index.html`) and one folder per topic.
- `src/worker.js` serves the assets and redirects the old kolesterol.zakiego.com to `/kolesterol/`.
- `site/vendor/ui-sdk/` is a self-hosted ui-sdk build.

Preview locally:

```bash
python3 -m http.server 4731 --bind 127.0.0.1 --directory site
```

Deploy (Zakiego Lab account):

```bash
XDG_CONFIG_HOME="$HOME/.wrangler-accounts/personal" wrangler deploy
```
