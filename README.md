# Sammy Sosa · Portfolio

Open `index.html` in your browser to see the site. Open the same folder in a code editor to make changes. Save, then refresh the browser. The site runs directly from its files. There is no install or build step.

## Replace the website on GitHub Pages

1. Unzip the download. Open the folder where you see `index.html` alongside `assets`, `css`, `js` and `projects`.
2. In your current repository, put those files and folders at the same level as your existing homepage. Include `.nojekyll` and this guide. Keep your existing `CNAME` if you use a custom domain. Keep `.git` and any repository settings in place.
3. In VS Code, check **Source Control** for any personal edits you want to keep. Stage the site files and commit and push to the branch used by Pages.
4. Check the live homepage, both project links and the Contact link. If a tab still shows the old icon, open the site in a new tab or do a hard refresh.

The first StubNow case study includes your eight static Figma exports. The second project is a separate copy with sample artwork that you can replace.

## Start here

| If you want to change… | Open | Find |
| --- | --- | --- |
| Your introduction or location | `index.html` | `INTRO` |
| Project names, order, artwork or links | `index.html` | `PROJECT 1` and `PROJECT 2` |
| Your on-page and printable résumé | `index.html` | `RÉSUMÉ` |
| Your email | `index.html` | Search for `sosasammy45@gmail.com` and update the footer text, mail link and printable résumé |
| The original case study | `projects/stubnow/index.html` | The six numbered section comments |
| The second case study | `projects/project-two/index.html` | The same six comments |
| Final screens and captions | Each project's `index.html` | `5 · FINAL EXPERIENCE` |
| Gallery colors and phone size | `css/style.css` | `--art` and `--screen-size` |
| Type families, sizes, line heights or tracking | `css/type.css` | `:root` for sizes and the style names below it for weights and spacing |
| Accent color, page width or margins | `css/style.css` | `--accent`, `--content`, `--gutter` |
| The hero image | `assets/images/eclipse.webp` | Replace that file or change both image references under `.hero` in `css/style.css` |
| Navigation | All three HTML files | The `<nav class="wrap bar">` inside the header |
| Orange tab icon | `assets/images/orange.svg` | The 32 px PNG fallback is `assets/images/orange-32.png`. All three pages use these two files. |
| Clock | `index.html` and `js/site.js` | Find `Dallas–Fort Worth Metroplex` in the homepage. The script uses `America/Chicago` for local time and daylight saving. |

**Before sharing publicly**, review the résumé and replace or remove the duplicate project when you have another case study ready. The first project uses your own Figma screens. The persona portrait and the second project’s example designs are illustrative.

## Working in VS Code

Open the extracted folder with **File → Open Folder**. On GitHub, open the repository and press **.** (period) to open VS Code in your browser. Select **Explorer** in the left sidebar. Expand **projects** and then **stubnow** or **project-two**. Click the chevron to collapse a folder when you finish with it.

Each project contains its own **index.html** and **images** folder. Keep the homepage at the top level. In VS Code, use **Ctrl+P** and type a folder name followed by `/index` to find the right page quickly.

### Project paths

Each project uses its own cover image for both the homepage and the project overview.

| Project | Homepage link (`href`) | Cover (`src`) |
| --- | --- | --- |
| StubNow | `projects/stubnow/index.html` | `projects/stubnow/images/cover.webp` |
| Second project | `projects/project-two/index.html` | `projects/project-two/images/cover.webp` |

## Add a project

1. In Explorer, right-click the **project-two** folder and choose **Copy**. Right-click **projects** and choose **Paste**. Rename the new folder to a short name such as **film-log**. Keep all project folders at the same level.
2. Open `projects/film-log/index.html`. Edit the title, description, project facts and case study copy. Keep the section IDs paired with the links in `<nav id="chapters">`.
3. Replace the images in `projects/film-log/images/`. You can reuse the same names in each project. The two starter projects have independent copies of every project image.
4. Open the top-level `index.html`. Copy an entire `<article class="project">` through its closing `</article>` and paste it inside the projects grid. Change the folder name in **both** the link and the cover path, then update the title, description and platform. Here is an example.

```html
<article class="project">
  <a href="projects/film-log/index.html">
    <div class="cover">
      <img src="projects/film-log/images/cover.webp" alt="" width="1440" height="900">
    </div>
    <div class="project-caption">
      <div>
        <h3 class="h2">Film Log</h3>
        <p>A shared watchlist for two.</p>
      </div>
      <span class="meta">Mobile app</span>
    </div>
  </a>
</article>
```

5. Refresh the homepage, open the new project, then select **All work** to check the return path. The grid adds rows automatically. The project links are plain HTML.

To replace project two, skip the copying steps and edit the existing folder and its homepage article. If you rename the folder, update both paths in the homepage article.

When using the browser editor, open **Source Control**. Review the changes, click the **+** alongside **Changes** to stage the intended edits, enter a message and select **Commit & Push**. If other edits are listed, stage only the files you want to publish.

## Use your own images

In a case study, `images/` refers to its own pictures and `../../` goes up two folders to the shared styles, scripts, tab icon and homepage. The page can be copied to any other folder directly inside `projects/` without changing these relative paths. Check filename capitalization.

| Image inside each project | Suggested replacement |
| --- | --- |
| `images/cover.webp` | 1440 × 900 or another 8∶5 image. It appears on the homepage and in the project overview. |
| `images/persona.webp` | A square persona portrait |
| `images/wireframes/` | Earlier designs for browsing, film details and writing a review |
| `images/screens/` | Five phone screens named by feature, in display order |

Update each image’s `width`, `height` and descriptive `alt` text when replacing it. Keep the empty alt on the homepage covers when the adjacent project title and description already identify the link. Review the example captions after replacing the artwork. Click a wireframe or screen to enlarge it. Press Escape to close it.

The first project uses three early PNGs in `images/wireframes/` and five final PNGs in `images/screens/`. They are local snapshots of your Figma frames. Replacing files with exports of the same size and name updates the page. The phone edge is drawn by the small style block in `projects/stubnow/index.html`. Its dimensions match the 440 × 956 final frames.

### Edit the Final experience gallery

Each `<figure>` contains one screen and the caption below it. To move a feature, move everything from `<figure>` through `</figure>`. Duplicate one to add a screen. For two or three screens in a group, put those figures in the same `<div class="feature-row">`. For a new group, duplicate a whole row. Add or remove the `violet` class on the row to switch between the violet and orange backgrounds.

On phones and tablets the screens stack in reading order, with each caption directly under its image. All the features are visible without JavaScript in this version. Selecting an image opens a larger view when JavaScript is available.

The flow diagram in the previous chapter is an ordered list. Edit the five steps directly, or replace that list with an image of your own flow.

## Type and layout

All ten styles from the supplied type sheet are in `css/type.css`. Each size has a desktop value and a compact value on the same line. At 900px and below, phones and tablets both use the mobile sizes and one column. To move the switch, edit the single `@media (max-width: 900px)` rule in `css/style.css`. The print and reduced-motion rules are independent of screen width.

A default browser uses 16px per rem. Divide a desired pixel size by 16 to get rem. For example, 40px is 2.5rem. A line height of 165% is `1.65`. Tracking of −2% is `-.02em`. The font files and their open licenses are included in `assets/fonts/` for Oxanium, IBM Plex Mono and Inter.

The optional scripts handle the Dallas–Fort Worth clock, printing, section navigation and enlarged images. Text and project links live in HTML. To save a PDF, choose **Print / PDF** under Résumé, then select **Save as PDF** in your browser. Turn off browser headers and footers if you see a date or URL.

## Publish a new GitHub Pages site

1. Sign in to GitHub. Create a repository named `YOUR-USERNAME.github.io` for a personal site, or use a name like `portfolio` for a site at `YOUR-USERNAME.github.io/portfolio/`. Use your actual GitHub username. GitHub Free supports Pages from public repositories.
2. Unzip first. Upload the **contents** of the folder so `index.html`, `assets/`, `css/`, `js/` and `projects/` all sit at the repository root. Include the empty `.nojekyll` file for plain static publishing. Commit to `main`.
3. Open **Settings → Pages** in that repository. Under **Build and deployment**, choose **Deploy from a branch**. Select **main**, choose **/(root)** and save.
4. When GitHub shows the site link, check both project links and the contact address on your phone. Future edits go live when you commit them to the selected branch.

The repository and site may be publicly visible. Keep private files and unpublished material out of the upload. The included code has no analytics, external font requests, accounts, API keys or domain settings. A separate preview does not sync changes to a GitHub repository.

[GitHub’s guide to creating a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) · [Choose a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
