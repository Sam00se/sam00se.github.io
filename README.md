# Sammy Sosa · Portfolio

Open `index.html` in your browser to see the site. Open the same folder in a code editor to make changes. Save, then refresh the browser. The site runs directly from its files. There is no install or build step.

## Start here

| If you want to change… | Open | Find |
| --- | --- | --- |
| Your introduction or location | `index.html` | `INTRO` |
| Project names, order, artwork or links | `index.html` | `PROJECT 1` and `PROJECT 2` |
| Your on-page and printable résumé | `index.html` | `RÉSUMÉ` |
| Your email | `index.html` | Replace **all** instances of `hello@example.com`, including the print version and mail link |
| The original case study | `projects/stubnow.html` | The six numbered section comments |
| The second case study | `projects/stubnow-copy.html` | The same six comments |
| Type families, sizes, line heights or tracking | `css/type.css` | `:root` for sizes and the style names below it for weights and spacing |
| Accent color, page width or margins | `css/style.css` | `--accent`, `--content`, `--gutter` |
| The hero image | `assets/images/eclipse.webp` | Replace that file or change both image references under `.hero` in `css/style.css` |
| The monogram and favicon | `assets/images/ss.svg` | Replace the SVG to update every page |
| Clock location | `js/site.js` | `America/Chicago` is the time zone for Fort Worth. The visible city is in `index.html` |

**Before sharing publicly**, review the intro and résumé, set your email, and replace or remove the duplicate case study. The case study copy is an edited draft. The architecture summary and proposed tests are suggestions. Confirm they match your work. The portraits, movie art, interface examples and sample numbers are illustrative. Replace the example work with your own exports before presenting it as your design.

## Add a project

1. Duplicate `projects/stubnow.html` in the same folder. Give it a short lowercase name such as `projects/film-log.html`.
2. In your copy, edit the browser title, meta description, overview, project facts and case study sections. If you remove a section, remove its link from `<nav id="chapters">` too. Keep each remaining link’s `href="#…"` paired with the corresponding section’s `id`.
3. Put new images in `assets/images/`. Use distinct filenames to avoid changing other projects. Both starter pages use the same example images, so overwriting a shared file changes both pages.
4. In `index.html`, copy one entire `<article class="project">` through its closing `</article>`. Paste the copy inside `<div class="projects">`. Change its link, picture, title, description and platform. Here is a complete example.

```html
<article class="project">
  <a href="projects/film-log.html">
    <div class="cover">
      <img src="assets/images/film-log.webp" alt="" width="1440" height="900">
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

To replace only project two, edit its existing HTML and homepage entry. If you rename the file, update the matching link. To remove it, delete the second article and its project file.

## Use your own images

Homepage paths start with `assets/`. Project pages live one folder deeper, so their paths start with `../assets/`. Keep these relative paths so the site also works under a GitHub repository name. Capitalization matters.

| Image | Suggested replacement |
| --- | --- |
| `discovery.webp` and `reactions.webp` | Project covers, 1440 × 900 or another 8∶5 size. Each is used on the homepage and in the matching project overview. |
| `angie.webp` | Square persona portrait |
| `browse.svg`, `details.svg`, `review.svg` | Three wireframes. Each is a standalone SVG. Replace with PNG or WebP by updating its `src`. |
| `screen-0.webp` through `screen-4.webp` | Portrait screens for discovery, posting, statistics, feeds and profile, in that order |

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
