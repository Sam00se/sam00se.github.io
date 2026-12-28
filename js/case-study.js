// Section navigation for the case studies.
const toggle = document.querySelector(".toggle");
const chapters = document.querySelector("#chapters");
const links = [...chapters.querySelectorAll("a")];
const sections = links.map(link => document.querySelector(link.hash));

toggle.hidden = false;
toggle.addEventListener("click", () => {
  const expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!expanded));
});
chapters.addEventListener("click", () => toggle.setAttribute("aria-expanded", "false"));

function markChapter() {
  const readingLine = window.innerHeight * 0.3;
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
  let current = 0;
  sections.forEach((section, index) => {
    if (section && section.getBoundingClientRect().top <= readingLine) current = index;
  });
  if (atEnd) current = links.length - 1;
  links.forEach((link, index) => {
    if (index === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
markChapter();
window.addEventListener("scroll", markChapter, { passive: true });
window.addEventListener("resize", markChapter);

// Compatibility for a project that still has the original expandable markup.
// Convert it once, keeping its own headings, words, and local image paths.
// New project pages already use figures and need no JavaScript to show them.
const gallery = document.querySelector("#experience .features");
const olderFeatures = gallery?.querySelectorAll(":scope > details");
if (olderFeatures?.length) {
  const rows = [];
  olderFeatures.forEach((item, i) => {
    if (i % 3 === 0) {
      const row = document.createElement("div");
      row.className = rows.length % 2 ? "feature-row violet" : "feature-row";
      rows.push(row);
    }
    const figure = document.createElement("figure");
    const caption = document.createElement("figcaption");
    const title = document.createElement("h4");
    title.className = "h2";
    title.textContent = item.querySelector("summary").textContent;
    caption.append(title, ...item.querySelectorAll("p"));
    figure.append(item.querySelector(".screen"), caption);
    rows[rows.length - 1].append(figure);
  });
  gallery.replaceChildren(...rows);
  const note = document.querySelector("#experience > .small");
  if (note) gallery.after(note);
}

// Zoom any screen or wireframe. The preview reuses the image and alt text
// from the HTML, so a replacement needs to be made in just one place.
if (typeof HTMLDialogElement !== "undefined") {
  const preview = document.createElement("dialog");
  preview.setAttribute("aria-label", "Enlarged design");
  preview.innerHTML = '<button class="nav" type="button">Close</button><img alt="">';
  document.body.append(preview);
  const enlarged = preview.querySelector("img");
  preview.addEventListener("click", event => {
    if (event.target !== enlarged) preview.close();
  });
  document.querySelectorAll(".screen img, .wires img").forEach(image => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "zoom";
    button.setAttribute("aria-label", "Enlarge image. " + image.alt);
    image.replaceWith(button);
    button.append(image);
    button.addEventListener("click", () => {
      enlarged.src = image.src;
      enlarged.alt = image.alt;
      preview.showModal();
    });
  });
}
