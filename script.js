// Set this to your resume path once uploaded, e.g. "resume.pdf"
const RESUME_FILE = "";
if (RESUME_FILE) {
  const link = document.getElementById("resumeLink");
  link.href = RESUME_FILE = "resume.pdf";
  link.hidden = false;
  document.getElementById("resumeNote").hidden = true;
}

const icons = {
  home: "M3 11l9-8 9 8M5 10v10h14V10",
  about: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-5 15-5 16 0",
  education: "M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5",
  skills: "M3 20L20 3v17zM13 16h3v-3",
  software: "M3 4h18v13H3zM8 21h8M12 17v4",
  projects: "M4 21V5h9v16M13 10h7v11M2 21h20M7 9h3M7 13h3",
  certificates: "M12 15a6 6 0 100-12 6 6 0 000 12zM9 14l-1 8 4-3 4 3-1-8",
  resume: "M6 2h9l4 4v16H6zM9 11h7M9 15h7",
  contact: "M3 5h18v14H3zM3 6l9 7 9-7"
};
const links = [...document.querySelectorAll(".dock a")];
const views = [...document.querySelectorAll("main > section")];
links.forEach((a) => a.insertAdjacentHTML("afterbegin",
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[a.dataset.icon]}"/></svg>`));

function show(moveFocus) {
  const hash = location.hash.slice(1);
  if (hash === "main") return;
  const view = views.find((v) => v.id === hash) || views[0];
  views.forEach((v) => { v.hidden = v !== view; });
  document.body.dataset.page = view.id;
  links.forEach((a) => {
    const active = a.dataset.icon === view.id;
    if (active) {
      a.setAttribute("aria-current", "page");
      a.scrollIntoView({ block: "nearest", inline: "center" });
    } else a.removeAttribute("aria-current");
  });
  window.scrollTo(0, 0);
  if (moveFocus) {
    view.tabIndex = -1;
    view.focus({ preventScroll: true });
  }
}
window.addEventListener("hashchange", () => show(true));
show(false);

// Skill meters follow the level written on each card
const steps = { Learning: 1, Beginner: 1, Basics: 2, Intermediate: 3 };
document.querySelectorAll(".software-card").forEach((card) => {
  const level = card.querySelector(".level").textContent.trim();
  card.insertAdjacentHTML("beforeend",
    `<div class="meter" aria-hidden="true"><i style="--fill:${(steps[level] || 1) / 4}"></i></div>`);
});

// Show a text label if a logo fails to load
    document.querySelectorAll("img[data-fallback]").forEach((img) => {
      const useText = () => img.replaceWith(img.dataset.fallback);
      if (img.complete && img.naturalWidth === 0) useText();
      else img.addEventListener("error", useText);
    });

    // Add each certificate file to the "certificates" folder and set its path below.
    // Example: file: "certificates/autocad.pdf"
    const certificates = [
      { title: "Data Analytics Internship", issuer: "NoviTech R&D Pvt. Ltd., Coimbatore", date: "Oct–Dec 2024", file: "" },
      { title: "AutoCAD Internship", issuer: "Rinex Technology, E-Cell IIT Bhubaneswar", date: "Jul–Sep 2024", file: "" },
      { title: "Brain-Computer Interface (BCI) Internship", issuer: "Pantech Prolabs India Pvt. Ltd.", date: "Jun 2025", file: "" },
      { title: "STAAD.Pro — Civil Engineering Design Mastery Workshop", issuer: "Guha Industrial Solutions, Neyveli", date: "Oct 2024", file: "" },
      { title: "ArchiCAD", issuer: "Nemetschek Group(Naan Mudhalavan),Graphisoft, India", date: "2026", file: "" },
      { title: "Optimization Models & Decision Support Systems for National Highways", issuer: "Online workshop, (NIT), Tiruchirappalli", date: "Jun 2026", file: "" },
      { title: "Piping Design Modelling and Detailing", issuer: "L&T EduTech (Naan Mudhalavan)", date: "2026", file: "" }
    ];

    const list = document.getElementById("certificateList");
    const dialog = document.getElementById("certificateDialog");
    const frame = document.getElementById("certificateFrame");

    certificates.forEach((certificate) => {
      const card = document.createElement("article");
      card.className = "certificate";

      const title = document.createElement("h3");
      title.textContent = certificate.title;
      const issuer = document.createElement("p");
      issuer.textContent = certificate.issuer;
      const date = document.createElement("p");
      date.textContent = certificate.date;

      const button = document.createElement("button");
      button.className = "button";
      button.type = "button";

      if (certificate.file) {
        button.textContent = "View certificate";
        button.addEventListener("click", () => {
          document.getElementById("viewerTitle").textContent = certificate.title;
          frame.src = certificate.file;
          dialog.showModal();
        });
      } else {
        button.textContent = "Certificate file not added";
        button.disabled = true;
      }

      card.append(title, issuer, date, button);
      list.appendChild(card);
    });

    document.getElementById("closeViewer").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    // Also runs when the viewer is closed with Escape
    dialog.addEventListener("close", () => frame.removeAttribute("src"));

    document.getElementById("year").textContent = new Date().getFullYear();
   // Date and time under the name
const clock = document.createElement("p");
document.querySelector("#home h1").after(clock);

function updateClock() {
  clock.textContent = new Date().toLocaleString("en-IN", {
    weekday: "short", day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit"
  });
}
updateClock();
setInterval(updateClock, 1000);

// Date and time in the footer, on every page
const footer = document.querySelector("footer");
const clock = document.createElement("div");
footer.append(clock);
footer.style.setProperty("display", "block", "important"); // show on Home too

function updateClock() {
  clock.textContent = new Date().toLocaleString("en-IN", {
    weekday: "short", day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit"
  });
}
updateClock();
setInterval(updateClock, 1000);
  
