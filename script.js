const jobs = [
    { id: 1, title: "UI/UX Designer", company: "Creative Studio", salary: "250 000 ₸", category: "Дизайн", location: "Алматы", type: "Полный день", icon: "🎨", description: "Создание удобных и современных интерфейсов для мобильных приложений и веб-сайтов.", requirements: ["Знание Figma", "Понимание UX/UI", "Навыки работы с прототипами"] },
    { id: 2, title: "Frontend Developer", company: "Tech Solutions", salary: "350 000 ₸", category: "IT", location: "Алматы", type: "Удалённо", icon: "💻", description: "Разработка современных веб-сайтов и интерактивных пользовательских интерфейсов.", requirements: ["HTML и CSS", "JavaScript", "Знание Git"] },
    { id: 3, title: "SMM Manager", company: "Media Group", salary: "200 000 ₸", category: "Маркетинг", location: "Алматы", type: "Гибкий график", icon: "📱", description: "Ведение социальных сетей, создание контента и развитие аккаунтов компании.", requirements: ["Креативность", "Создание контента", "Знание социальных сетей"] },
    { id: 4, title: "Graphic Designer", company: "Art Space", salary: "230 000 ₸", category: "Дизайн", location: "Алматы", type: "Полный день", icon: "🖌️", description: "Разработка рекламных материалов, баннеров, логотипов и графического контента.", requirements: ["Adobe Photoshop", "Adobe Illustrator", "Чувство композиции"] },
    { id: 5, title: "Sales Manager", company: "Business Pro", salary: "280 000 ₸", category: "Продажи", location: "Алматы", type: "Полный день", icon: "💼", description: "Работа с клиентами, консультации и развитие отношений с партнёрами.", requirements: ["Коммуникабельность", "Навыки переговоров", "Ответственность"] }
];

let favorites = [];
let selectedJob = null;
let currentCategory = "Все";

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => screen.classList.remove("active"));
    document.getElementById(screenId).classList.add("active");
    document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.toggle("active", item.dataset.page === screenId);
    });
    if (screenId === "favorites") renderFavorites();
    if (screenId === "jobs") renderJobs();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function createJobCard(job) {
    const saved = favorites.includes(job.id);
    return `
        <article class="job-card">
            <div class="job-top">
                <div class="company-icon">${job.icon}</div>
                <button class="favorite ${saved ? "saved" : ""}" onclick="toggleFavorite(${job.id})">${saved ? "♥" : "♡"}</button>
            </div>
            <h3>${job.title}</h3>
            <p class="company">${job.company} · ${job.location}</p>
            <div class="job-tags"><span>${job.category}</span><span>${job.type}</span></div>
            <div class="job-bottom">
                <span class="salary">${job.salary}</span>
                <button class="details-button" onclick="openDetails(${job.id})">Подробнее →</button>
            </div>
        </article>`;
}

function renderJobs() {
    const filtered = jobs.filter(job => currentCategory === "Все" || job.category === currentCategory);
    document.getElementById("allJobs").innerHTML = filtered.length ? filtered.map(createJobCard).join("") : "<p>Вакансии не найдены.</p>";
}

function renderHome() {
    document.getElementById("homeJobs").innerHTML = jobs.slice(0, 3).map(createJobCard).join("");
}

function toggleFavorite(id) {
    favorites = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
    renderHome();
    renderJobs();
    renderFavorites();
}

function renderFavorites() {
    const favoriteList = jobs.filter(job => favorites.includes(job.id));
    document.getElementById("favoriteJobs").innerHTML = favoriteList.length
        ? favoriteList.map(createJobCard).join("")
        : "<p class='muted'>У тебя пока нет избранных вакансий. Добавь понравившиеся вакансии ♡</p>";
}

function openDetails(id) {
    selectedJob = jobs.find(job => job.id === id);
    document.getElementById("jobDetails").innerHTML = `
        <div class="detail-icon">${selectedJob.icon}</div>
        <h1>${selectedJob.title}</h1>
        <p class="muted">${selectedJob.company}</p>
        <div class="job-tags"><span>${selectedJob.location}</span><span>${selectedJob.type}</span><span>${selectedJob.category}</span></div>
        <h2 class="salary">${selectedJob.salary} / месяц</h2>
        <h2>Описание вакансии</h2>
        <p class="detail-description">${selectedJob.description}</p>
        <h2>Требования</h2>
        <div class="detail-list">${selectedJob.requirements.map(item => "✓ " + item).join("<br>")}</div>
        <button class="primary full" onclick="showScreen('application')">Откликнуться</button>`;
    showScreen("details");
}

function filterCategory(category) {
    currentCategory = category;
    document.querySelectorAll(".filter").forEach(button => {
        button.classList.toggle("active", button.textContent.trim() === category);
    });
    showScreen("jobs");
    renderJobs();
}

function searchJobs() {
    const value = document.getElementById("searchHome").value.toLowerCase();
    showScreen("jobs");
    document.getElementById("searchJobsInput").value = value;
    searchJobsPage();
}

function searchJobsPage() {
    const value = document.getElementById("searchJobsInput").value.toLowerCase();
    const filtered = jobs.filter(job =>
        job.title.toLowerCase().includes(value) ||
        job.company.toLowerCase().includes(value) ||
        job.category.toLowerCase().includes(value)
    );
    currentCategory = "Все";
    document.querySelectorAll(".filter").forEach(button => {
        button.classList.toggle("active", button.textContent.trim() === "Все");
    });
    document.getElementById("allJobs").innerHTML = filtered.length
        ? filtered.map(createJobCard).join("")
        : "<p class='muted'>По твоему запросу ничего не найдено.</p>";
}

document.getElementById("applicationForm").addEventListener("submit", function(event) {
    event.preventDefault();
    if (!selectedJob) return;
    alert("Отклик на вакансию «" + selectedJob.title + "» отправлен!");
    this.reset();
    showScreen("success");
});

renderHome();
renderJobs();
