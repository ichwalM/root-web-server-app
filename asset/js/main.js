const projects = [
    {
        id: 1,
        icon: "../asset/img/projects/riset-fikom.png",
        title: "Risearch Fikom App",
        description:
            "Innovative web application for business management and analytics.",
        tech: ["Laravel", "Alpine Js", "MYSQL", "Tailwind"],
        url: "http://172.125.0.236/riset-app/",
    },
    {
        id: 2,
        icon: "../asset/img/portfolio/ichwal.png",
        title: "Portfolio Ichwal",
        description: "",
        tech: ["React", "Tailwind"],
        url: "http://172.125.0.236/ichwal",
    },
];

function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    grid.innerHTML = projects
        .map(
            (project) => `
        <div class="project-card" onclick="navigateToProject('${project.url}')">
            <img class="project-icon" src="${project.icon}" alt="${project.title
                }">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="project-tech">
                ${project.tech
                    .map((tech) => `<span class="tech-tag">${tech}</span>`)
                    .join("")}
            </div>
            <a href="${project.url
                }" target="_blank" class="project-link" onclick="event.stopPropagation()">
                Learn More →
            </a>
        </div>
    `
        )
        .join("");
}

function navigateToProject(url) {
    window.location.href = url;
}

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const html = document.documentElement;

const currentTheme = localStorage.getItem("theme") || "light";
html.setAttribute("data-theme", currentTheme);
updateThemeButton(currentTheme);

themeToggle.addEventListener("click", () => {
    const theme = html.getAttribute("data-theme");
    const newTheme = theme === "light" ? "dark" : "light";

    html.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeButton(newTheme);
});

function updateThemeButton(theme) {
    if (theme === "dark") {
        themeIcon.textContent = "☀️";
        themeToggle.innerHTML = '<span id="themeIcon">☀️</span>';
    } else {
        themeIcon.textContent = "🌙";
        themeToggle.innerHTML = '<span id="themeIcon">🌙</span>';
    }
}

renderProjects();
