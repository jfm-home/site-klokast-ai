# klokast.ai

The website https://www.klokast.ai. The site is the directory `www/`; there is
no build step. To see it on your computer:

```sh
python3 -m http.server --directory www
```

The [Klokast static-site connector](https://github.com/klokast/klokast-static)
publishes the directory `www/`.

## Publish a change

A push alone does not change the website.

1. Commit the change, and push it to the branch `main`.
2. On your laptop, publish the newest commit:

   ```sh
   kk app static-site publish
   ```
3. Check the commit in service and the tunnel:

   ```sh
   kk app static-site health
   ```

Browsers and Cloudflare keep scripts, styles, fonts and pictures for up to 4
hours. When you change such a file, change also its address in the page, for
example `style.css?v=2`.

An agent on an AI runner has no `kk`. It uses the last step of
[With an agent](https://github.com/klokast/klokast-static#with-an-agent), with
the name `static-site`.
