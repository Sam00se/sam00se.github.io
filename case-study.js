/* The six chapter links and the native feature gallery work without a script.
   This adds a small-screen menu and highlights the chapter currently being read. */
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

// On phones, closing a tall panel above the selected one can move the new
// heading offscreen. Keep the chosen heading and its description in view.
document.querySelectorAll(".features details").forEach(panel => {
  panel.addEventListener("toggle", () => {
    if (!panel.open || !toggle.offsetWidth || !panel.contains(document.activeElement)) return;
    const top = panel.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight / 3) panel.scrollIntoView({ block: "start" });
  });
});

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
