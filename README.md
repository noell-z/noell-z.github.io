# Your portfolio site: how to use it

This guide covers everything you need to look after your website on your own: where it lives, how to change text, pictures, videos and projects, and what to do when something goes wrong.

---

## 1. The three places you will use

| What | Address | What it is for |
| --- | --- | --- |
| **Your website** | https://noell-z.github.io | What visitors see. Share this link. |
| **The editor (Pages CMS)** | https://app.pagescms.org | Where you change the website. |
| **The publishing log (GitHub Actions)** | https://github.com/noell-z/noell-z.github.io/actions | Where you check that a change has gone live. |

You only need the first two day to day. The third is for checking or fixing.

**How it works in one sentence:** you change something in the editor and press **Save**, and about one minute later the website updates by itself.

---

## 2. Opening the editor

1. Go to **https://app.pagescms.org**.
2. Click **Sign in with GitHub** and sign in as **noell-z** if asked.
3. Click **noell-z.github.io** in the list of repositories.
4. If it asks for a branch, choose **main**.

The address bar should now start with `app.pagescms.org/noell-z/noell-z.github.io/main`.

### What you see

The left sidebar has three groups:

**Content**: one form for each part of the site.

| Sidebar item | Changes this on the website |
| --- | --- |
| **Site settings** | Your name, email, LinkedIn, the small lines at the very top of every page, the sharing picture, the "site under construction" note |
| **Home page** | The words under your name, your short description, the links under it, the "Currently" boxes, your portrait, the featured projects |
| **About page** | Your biography, the facts under your photo, Education, Skills, the "Off the pitch" note |
| **Research page** | The subtitle, your research statement, the Topics list, Current work |
| **Projects** | Every project: its card on the Projects page and its own page |
| **Experience page** | Every section (Research, Industry, Leadership and service, Teaching and mentoring), its entries and the photo strip |
| **Projects, CV and Contact pages** | The headings and subtitles of those pages, and the CV page images |

**Media**: every picture, video and download file the site uses. You can upload new ones here.

**Admin**: you can ignore this group.
- **Actions** and **Collaborators** are not needed.
- **Configuration** is the file that builds these forms. **Do not edit it.** A small mistake there makes forms disappear.

---

## 3. Making any change (the basic routine)

1. Click the form in the sidebar, for example **About page**.
2. Find the box you want and click into it. Type your change.
3. Click **Save** (top right).
4. Wait about one minute, then open https://noell-z.github.io and refresh the page.

If you don't see the change, press **Ctrl + F5** to force a fresh copy. If it still isn't there, see **section 9**.

**You can undo anything.** The clock icon at the top right of a form shows its history. You can open an older version and save it again.

---

## 4. The kinds of boxes in the forms

| Box | What it looks like | How to use it |
| --- | --- | --- |
| **Short text** | A one-line box | Type normally. |
| **Long text** | A taller box | Type normally. To make a link, see **Making links** below. |
| **Rich text** (Biography, Research statement, project write-ups) | A box with a small toolbar | Works like a basic word processor: bold, headings, bullet lists, links. Use the toolbar buttons. |
| **Image** | A picture thumbnail, or an empty box | Click it to choose a picture from Media or upload a new one. The bin icon removes it. |
| **File** (project figures) | Like Image, but also takes videos | Same as Image. Videos must be **.mp4**. |
| **Tick box** | On/off | Click to switch. |
| **Drop-down** | A list of choices | Pick one. |
| **List** | Several items stacked, with an add button below | Add, remove and reorder items (see **Lists** below). |

### Making links in plain text boxes

In boxes that are not rich text, a link is written like this:

```
[the words people click](the address)
```

Examples:

- `[football podcast](https://open.spotify.com/show/...)` links to another website.
- `[digital twin](/projects/digital-twin.html)` links to a page on your own site. Start with `/` for your own pages.

To make words **bold** in a caption, put two stars on each side: `**Fig. 1**`.

### Lists

Many things are lists: links, "Currently" boxes, skills, experience entries, project figures, bullet points.

- **Add an item:** click the add button under the list, then fill in the new item's boxes.
- **Remove an item:** click the bin or remove icon on that item.
- **Reorder:** drag the item by its handle (the dotted grip) to a new position. The order on the website follows the order in the list.
- Items can be collapsed or expanded. Click an item's title bar to open it.

---

## 5. Common jobs, step by step

### Change the words under your name, or your short description
**Home page** → **Words under your name** / **Short description** → Save.

### Change your biography
**About page** → **Biography**. The first paragraph automatically gets the large first letter. Leave a blank line between paragraphs. Save.

### Change your portrait
**Home page** → **Portrait** → click the picture → upload the new photo → Save. The About page has its own **Portrait** box: change it there too. Square photos look best.

### Update the "Currently" boxes on the home page
**Home page** → **Currently**. Each item has a **Label** (small green word, like "Research") and **Text**. Three items fit in one row. Save.

### Add or remove a skill
**About page** → **Skills**. Each skill group has:
- **Group**: the name on the left, like "Control".
- **Skills**: the list of skills, as one line separated by commas.
- **Linked work**: the small green links after the skills. Each has **Text** and **Link**.

### Add a job, role or award to Experience
**Experience page** → **Sections** → open the right section → **Entries** → add an item, then fill in:
- **When**: for example `Jun 2026 to now`
- **Title**: the role
- **Organisation and place**
- **Short description**, for one sentence, *or* **Bullet points**, for several. You can use both.

Drag it to the right place in the list (newest first), then Save.

To add a **whole new section** (for example "Awards"), add an item under **Sections** and give it a **Section title**.

### Change the photos on the Experience page
**Experience page** → open the section → **Photo strip**. Each photo has **Image**, **Description** and **Fit**:
- `cover` fills the box and may crop the edges. Use it for photos.
- `contain` shows the whole picture. Use it for drawings and diagrams.

Three photos fit per row.

### Turn off "[site under construction]"
**Site settings** → untick **Show the "site under construction" note at the bottom** → Save.

### Change your email or LinkedIn
**Site settings** → **Email** / **LinkedIn URL**. Also update **Home page** → **Links**, which has its own email and LinkedIn links. Save both.

---

## 6. Projects

### Edit a project
**Projects** in the sidebar shows every project in display order. Click one to open it.

| Box | Where it shows |
| --- | --- |
| **Title** | Card heading and page heading |
| **Position in the list** | Order on the Projects page. 1 is first. |
| **Hide this project** | Tick to remove it from the site without deleting it |
| **Status** | The small tag: Ongoing, Completed or Published |
| **Your role**, **When** | The facts strip at the top of the project page and the card |
| **One-line summary** | Under the title on the card and the page |
| **Tools** | The small tags on the card, and "Tools" on the page |
| **Card image** + **Card image description** | The picture on the Projects page card |
| **Card image fit** | `cover` fills and crops; `contain` shows the whole picture |
| **Card text when there is no image** | Only used when there's no card image. It shows big text on a dark card instead. |
| **Write-up** | The main text of the project page. Use the toolbar for headings (Heading 2) and bullet lists. |
| **Buttons under the write-up** | Buttons such as "Code on GitHub". Each needs **Text** and **Link**. |
| **Small note under the write-up** | Small grey text, for example supervisor or course |
| **Figures and videos** | Pictures and videos shown below the write-up (see next) |

### Figures and videos on a project page
Each figure has:
- **Image or video**: pick or upload the file. Videos play by themselves on a loop, with no sound.
- **Description**: what's in the picture, for people using screen readers.
- **Caption**: the line under it. Start with `**Fig. 1**` to make the label bold.
- **Size**:
  - `full`: full width.
  - `half`: two halves in a row sit side by side.
  - `third`: three thirds in a row sit side by side.
  - `narrow`: a medium-width single figure.
- **Frame**:
  - `plain`: no padding. Use it for videos.
  - `pad`: white padding. Good for diagrams and screenshots.
  - `photo`: for photographs.
  - `contain`: for CAD renders on white.

To put two pictures side by side, give both `half` and keep them next to each other in the list.

### Add a new project
1. Click **Projects** in the sidebar.
2. Click the add or new entry button (top right).
3. Fill in at least **Title**, **Position in the list**, **Status**, **One-line summary** and **Write-up**.
4. Save.

The file name comes from the title, so "Smart Greenhouse" becomes the page `/projects/smart-greenhouse.html`. It appears on the Projects page automatically.

### Show a project on the home page
**Home page** → **Featured projects**. Each item needs:
- **Project file name**: the last part of the project's web address, without `.html`. For example, the project at `noell-z.github.io/projects/trace.html` is `trace`. The current ones are `digital-twin`, `modular-bench`, `trace`, `untracked-pv`, `extremum-seeking` and `embedded-systems`. If the name is typed wrongly, that item simply doesn't appear on the home page.
- **Image**, **Image description**, **Blurb**.

The **first** item becomes the big story on the left, and the next two sit on the right. Three items is the right number.

### Remove a project
Tick **Hide this project** and Save. This is safer than deleting, because you can bring it back. If it is also on the home page, remove it from **Home page** → **Featured projects**.

---

## 7. Pictures, videos and files

### Uploading
Either click **Media** in the sidebar and use the upload button, or click any image or file box in a form and upload from there.

Media has folders:
- `img`: pictures
- `video`: videos
- `cv`: the CV page images
- `downloads`: files people can download, such as `.zip`

Put new files in the matching folder.

### Size tips
- **Photos:** 1600 pixels wide is plenty. Phone photos are often much bigger: shrink them before uploading (for example at https://squoosh.app) so pages load quickly.
- **Videos:** use **.mp4** and keep them short, ideally under 10 MB. Large videos make pages slow.
- **GIFs** are very heavy. A short .mp4 looks the same and is much smaller.
- File names with no spaces are best, for example `bench-photo-2.jpg`.

### Linking to a download
Upload the file to `downloads`, then add a button in a project's **Buttons under the write-up**, with a **Link** like `/assets/downloads/my-file.zip`.

---

## 8. Updating your CV

The CV page shows **pictures of each page**, so visitors can read it but can't download it.

1. Turn each page of your new CV into an image. Two easy ways:
   - Open the PDF, zoom so one page fills the screen, and take a screenshot of each page (Windows: **Win + Shift + S**). Save each as PNG.
   - Or use a free online "PDF to PNG" converter.
2. In the editor, open **Projects, CV and Contact pages** → **CV page images**.
3. Replace the images in order: page 1 first, then page 2. Remove extras if the new CV is shorter.
4. Save.

Use clear, high-resolution images (at least 1600 pixels wide) so the text stays sharp.

---

## 9. Checking a change went live, and fixing problems

### Check it went live
1. Open https://github.com/noell-z/noell-z.github.io/actions.
2. The top line is your latest save, named like *Update content/about.yml (via Pages CMS)*.
   - **Yellow circle:** still publishing. Wait a minute. The page refreshes itself every 30 seconds, so press F5 for the newest status.
   - **Green tick:** it's live. Refresh your site with **Ctrl + F5**.
   - **Red cross:** something in your change broke the build. The site keeps showing the previous version, so nothing is broken for visitors.

### If you get a red cross
- This is rare when you only use the forms. It usually means a file was edited outside the forms, or an uploaded file is too big.
- Open the last thing you changed, check what you typed, and fix or undo it with the history (clock) icon. Save again.
- If you can't see the problem, send the link of the failed run (click it in Actions, then copy the address) to whoever helps you.

### If a form is missing from the sidebar
Someone changed **Configuration**. Use the history to restore it, or ask for help. Don't keep editing other forms until it's fixed.

### If a picture doesn't show
Check that the image box isn't empty and that the file is in Media. Re-pick it from the Media library and Save.

---

## 10. Good to know

- **Who can see what:** anyone with the link can view the site on any computer or phone, without signing in. Only you can edit it, because editing needs your GitHub account.
- **This repository is public.** Anyone can browse the files behind the site on GitHub. Don't upload anything you wouldn't want public.
- **Your GitHub account is the key.** Keep its password safe, and turn on two-factor authentication in GitHub settings.
- **Contact form:** the form on the Contact page opens the visitor's own email app with their message filled in, so messages arrive in your normal email.
- **Rover code:** the cart and remote firmware is in a separate repository, https://github.com/noell-z/stm32-robot-cart, linked from the embedded systems project.
- **Custom address:** you can later buy a domain (for example `kaaretietaah.com`) and point it at this site. GitHub Pages supports this under the repository's **Settings → Pages**.

---

## For developers: building on your own computer

The page text lives in `content/` (one YAML file per page, one Markdown file per project in `content/projects/`). `_src/build.mjs` turns it into the finished site in `dist/`, `css/site.css` holds the design, and `js/site.js` the small scripts. `.pages.yml` defines the Pages CMS forms. Every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes the site.

```
npm install
npm run build
npm run preview
```

Then open http://localhost:8090.
