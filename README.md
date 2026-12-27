# Sammy Sosa · Portfolio

Open `index.html` in your browser to see the site. Open the same folder in a code editor to make changes. Save, then refresh the browser. The site runs directly from its files. There is no install or build step.

## Start here

| If you want to change… | Open | Find |
| --- | --- | --- |
| Your introduction or location | `index.html` | `INTRO` |
| Project names, order, artwork or links | `index.html` | `PROJECT 1` and `PROJECT 2` |
| Your on-page and printable résumé | `index.html` | `RÉSUMÉ` |
| Your email | `index.html` | Replace **all** instances of `hello@example.com`, including the print version and mail link |
| The original case study | `projects/stubnow/index.html` | The six numbered section comments |
| The second case study | `projects/project-two/index.html` | The same six comments |
| Type families, sizes, line heights or tracking | `css/type.css` | `:root` for sizes and the style names below it for weights and spacing |
| Accent color, page width or margins | `css/style.css` | `--accent`, `--content`, `--gutter` |
| The hero image | `assets/images/eclipse.webp` | Replace that file or change both image references under `.hero` in `css/style.css` |
| The monogram and favicon | `assets/images/ss.svg` | Replace the SVG to update every page |
| Clock location | `js/site.js` | `America/Chicago` is the time zone for Fort Worth. The visible city is in `index.html` |

**Before sharing publicly**, review the intro and résumé, set your email, and replace or remove the duplicate case study. The case study copy is an edited draft. The architecture summary and proposed tests are suggestions. Confirm they match your work. The portraits, movie art, interface examples and sample numbers are illustrative. Replace the example work with your own exports before presenting it as your design.

## Working in VS Code

Open the extracted folder with **File → Open Folder**. On GitHub, open the repository and press **.** (period) to open VS Code in your browser. Select **Explorer** in the left sidebar. Expand **projects** and then **stubnow** or **project-two**. Click the chevron to collapse a folder when you finish with it.

Each project contains its own **index.html** and **images** folder. Keep the homepage at the top level. In VS Code, use **Ctrl+P** and type a folder name followed by `/index` to find the right page quickly.

### Switching from the earlier ZIP

If you already customized your copy, save a backup and keep your edits. The new ZIP starts from the original portfolio. You can bring over the two new project folders and edit only the project links and covers in your existing homepage. Use the following paths.

| Project | Homepage link (`href`) | Cover (`src`) |
| --- | --- | --- |
| StubNow | `projects/stubnow/index.html` | `projects/stubnow/images/cover.webp` |
| Second project | `projects/project-two/index.html` | `projects/project-two/images/cover.webp` |

If you edited a case study, transfer your text and images into its new folder. Test the new links before removing old files. If you’ve already shared the old case study URLs, keep those pages available until you have updated the links.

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

In a case study, `images/` refers to its own pictures and `../../` goes up two folders to the shared styles, scripts, logo and homepage. The page can be copied to any other folder directly inside `projects/` without changing these relative paths. Check filename capitalization.

| Image inside each project | Suggested replacement |
| --- | --- |
| `images/cover.webp` | 1440 × 900 or another 8∶5 image. It appears on the homepage and in the project overview. |
| `images/persona.webp` | A square persona portrait |
| `images/wireframes/` | Browse, details and review wireframes |
| `images/screens/` | Five phone screens named by feature, in display order |

Update each image’s `width`, `height` and descriptive `alt` text when replacing it. Keep the empty alt on the homepage covers when the adjacent project title and description already identify the link. Review the example captions after replacing the artwork. Click a wireframe or screen to enlarge it. Press Escape to close it.

The feature gallery uses one `<details name="features">` per screen. Duplicate a block to add a feature. Keep the `open` attribute on the first block only. The flow diagram is an ordered list. Edit the five steps directly, or replace that list with an image of your own flow.

## Type and layout

All ten styles from the supplied type sheet are in `css/type.css`. Each size has a desktop value and a compact value on the same line. At 900px and below, phones and tablets both use the mobile sizes and one column. To move the switch, edit the single `@media (max-width: 900px)` rule in `css/style.css`. The print and reduced-motion rules are independent of screen width.

A default browser uses 16px per rem. Divide a desired pixel size by 16 to get rem. For example, 40px is 2.5rem. A line height of 165% is `1.65`. Tracking of −2% is `-.02em`. The font files and their open licenses are included in `assets/fonts/` for Oxanium, IBM Plex Mono and Inter.

The optional scripts handle the Fort Worth clock, printing, section navigation and enlarged images. Text and project links live in HTML. To save a PDF, choose **Print / PDF** under Résumé, then select **Save as PDF** in your browser. Turn off browser headers and footers if you see a date or URL.

## Publish to GitHub Pages

1. Sign in to GitHub. Create a repository named `YOUR-USERNAME.github.io` for a personal site, or use a name like `portfolio` for a site at `YOUR-USERNAME.github.io/portfolio/`. Use your actual GitHub username. GitHub Free supports Pages from public repositories.
2. Unzip first. Upload the **contents** of the folder so `index.html`, `assets/`, `css/`, `js/` and `projects/` all sit at the repository root. Include the empty `.nojekyll` file for plain static publishing. Commit to `main`.
3. Open **Settings → Pages** in that repository. Under **Build and deployment**, choose **Deploy from a branch**. Select **main**, choose **/(root)** and save.
4. When GitHub shows the site link, check both project links and the contact address on your phone. Future edits go live when you commit them to the selected branch.

The repository and site may be publicly visible. Keep private files and unpublished material out of the upload. The included code has no analytics, external font requests, accounts, API keys or domain settings. A separate preview does not sync changes to a GitHub repository.

[GitHub’s guide to creating a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) · [Choose a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
