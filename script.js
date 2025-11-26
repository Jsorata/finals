// Navigation Section Switching
const links = document.querySelectorAll("nav a");
const sections = document.querySelectorAll(".section");

links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    // Remove active
    links.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    // Hide all sections
    sections.forEach(sec => sec.classList.remove("visible"));

    // Show target section
    const target = link.getAttribute("data-target");
    document.getElementById(target).classList.add("visible");
  });
});
