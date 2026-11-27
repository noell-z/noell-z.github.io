# noell-z.github.io

Personal portfolio of Kaare Yirviel Tietaah, live at https://noell-z.github.io.

A static site: plain HTML, one stylesheet (`css/site.css`) and one small script (`js/site.js`). GitHub Pages serves the files as they are.

## Editing

All page text lives in `_src/build.mjs`. Change it there, then rebuild every page from this folder:

```
node _src/build.mjs
```

Images and videos go in `assets/img` and `assets/video`. The CV is shown as page images in `assets/cv`.

Commit and push to `main`, and GitHub Pages republishes the site within a minute or two.
