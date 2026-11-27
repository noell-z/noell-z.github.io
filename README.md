# noell-z.github.io

Personal portfolio of Kaare Yirviel Tietaah, live at https://noell-z.github.io.

## Editing the site

The easy way is **Pages CMS**: go to https://app.pagescms.org, sign in with GitHub, and open this repository. Every page has its own form. Saving commits the change here, and the site rebuilds and republishes by itself within a couple of minutes (watch the **Actions** tab).

Where things live:

- `content/` holds all the text: one YAML file per page, and one Markdown file per project in `content/projects/`.
- `assets/` holds images, videos, the CV page images and downloads. Upload new files through the Pages CMS media library.
- `.pages.yml` defines the Pages CMS forms.
- `_src/build.mjs` turns `content/` into the finished pages in `dist/`. `css/site.css` and `js/site.js` are the design and the small bits of behaviour.

To add a project, create a new entry under **Projects** in Pages CMS. Its file name becomes its web address (for example `my-project.md` becomes `/projects/my-project.html`). Set **Position in the list** to control the order. To show it on the home page, add its file name under **Featured projects** on the Home page form.

## Building on your own computer

```
npm install
npm run build
npm run preview
```

Then open http://localhost:8090.
