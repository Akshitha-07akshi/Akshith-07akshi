/**
 * Smart Career Navigator - Core Platform Application Scripting
 */

// Global App Initialization State Management
document.addEventListener("DOMContentLoaded", () => {
    initLoader();
    initThemeEngine();
    initScrollFramework();
    
    // Feature Checks based on Active Layout DOM Matches
    if (document.querySelector(".counter")) initAnimatedCounters();
    if (document.querySelector(".faq-item")) initFaqAccordion();
    if (document.getElementById("careerGrid")) initCareerExplorer();
    if (document.getElementById("contactForm")) initContactValidation();
});

// 1. App Engine Boot Loader Simulation
function initLoader() {
    window.addEventListener("load", () => {
        const loader = document.getElementById("loader");
        if (loader) {
            loader.classList.add("hidden");
        }
    });
    // Fallback visibility processing loop if asset cache loads near instantaneously
    setTimeout(() => {
        document.getElementById("loader")?.classList.add("hidden");
    }, 400);
}

// 2. Dark/Light Theme Switching with System Memory Sync
function initThemeEngine() {
    const toggleBtn = document.getElementById("theme-toggle");
    const currentTheme = localStorage.getItem("theme-preference") || "dark";
    
    document.documentElement.setAttribute("data-theme", currentTheme);
    updateThemeIcon(toggleBtn, currentTheme);

    toggleBtn?.addEventListener("click", () => {
        const activeTheme = document.documentElement.getAttribute("data-theme");
        const nextTheme = activeTheme === "dark" ? "light" : "dark";
        
        document.documentElement.setAttribute("data-theme", nextTheme);
        localStorage.setItem("theme-preference", nextTheme);
        updateThemeIcon(toggleBtn, nextTheme);
    });
}

function updateThemeIcon(btn, theme) {
    if (!btn) return;
    const icon = btn.querySelector("i");
    if (theme === "light") {
        icon.className = "fas fa-sun";
    } else {
        icon.className = "fas fa-moon";
    }
}

// 3. Document Tracking & Back-To-Top Engine Interceptor
function initScrollFramework() {
    const scrollBtn = document.getElementById("scrollToTop");
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            if (scrollBtn) scrollBtn.style.display = "flex";
        } else {
            if (scrollBtn) scrollBtn.style.display = "none";
        }
    });

    scrollBtn?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// 4. Mathematical Base Stat Counter Drivers
function initAnimatedCounters() {
    const counters = document.querySelectorAll(".counter");
    
    counters.forEach(counter => {
        const target = +counter.getAttribute("data-target");
        const increment = target / 60; // Performance tuning step configuration speed
        
        const updateCount = () => {
            const current = +counter.innerText;
            if (current < target) {
                counter.innerText = Math.ceil(current + increment);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target.toLocaleString() + (target === 98 ? "" : "+");
            }
        };
        updateCount();
    });
}

// 5. Interface Accordion Menu Expanders
function initFaqAccordion() {
    const items = document.querySelectorAll(".faq-item");
    
    items.forEach(item => {
        const question = item.querySelector(".faq-question");
        question.addEventListener("click", () => {
            const isOpen = item.classList.contains("open");
            // Collapse neighboring cards to emulate system clarity
            document.querySelectorAll(".faq-item").forEach(el => el.classList.remove("open"));
            if (!isOpen) item.classList.add("open");
        });
    });
}

// 6. Career Explorer Search Engine Base & Local Data Processing Store
function initCareerExplorer() {
    const datasets = [
        { name: "Full-Stack Web Dev", category: "programming", skills: "HTML, CSS, JS, Node.js, Databases", salary: "$95,000", resource: "MDN Web Docs / freeCodeCamp" },
        { name: "AI Research Engineer", category: "ai", skills: "Python, PyTorch, Linear Algebra, NLP", salary: "$145,000", resource: "DeepLearning.AI / Coursera" },
        { name: "UI/UX Product Designer", category: "design", skills: "Figma, Wireframing, User Research", salary: "$88,000", resource: "Interaction Design Foundation" },
        { name: "Business Growth Strategy Lead", category: "business", skills: "Financial Modeling, Excel, Agile Management", salary: "$110,000", resource: "Harvard Business Review" },
        { name: "Health Informatics Manager", category: "healthcare", skills: "Data Analytics, EHR Systems, Compliance", salary: "$102,000", resource: "HIMSS Training Pathway" },
        { name: "Cloud Infrastructure Architect", category: "programming", skills: "AWS, Docker, Linux, Kubernetes Automation", salary: "$130,000", resource: "AWS Skill Builder Academy" }
    ];

    const grid = document.getElementById("careerGrid");
    const search = document.getElementById("searchInput");
    const filter = document.getElementById("categoryFilter");

    function renderCards(filteredData) {
        grid.innerHTML = "";
        if (filteredData.length === 0) {
            grid.innerHTML = `<div class="card glass" style="grid-column: 1/-1; text-align: center;"><h3>No career pathways match your query criteria.</h3></div>`;
            return;
        }

        filteredData.forEach(item => {
            const cardHtml = `
                <div class="card glass">
                    <span class="gradient-text" style="text-transform: uppercase; font-size: 0.75rem; font-weight:700; letter-spacing:1px">${item.category}</span>
                    <h3 style="margin: 0.4rem 0 1rem 0">${item.name}</h3>
                    <p style="font-size:0.9rem; margin-bottom: 0.6rem;"><strong>Skills Needed:</strong> ${item.skills}</p>
                    <p style="font-size:0.9rem; margin-bottom: 0.6rem;"><strong>Est. Salary:</strong> <span style="color:#22c55e; font-weight:600">${item.salary}</span></p>
                    <p style="font-size:0.9rem;"><strong>Top Resource:</strong> <em style="color:#38bdf8">${item.resource}</em></p>
                </div>
            `;
            grid.insertAdjacentHTML("beforeend", cardHtml);
        });
    }

    function liveFilterExecution() {
        const query = search.value.toLowerCase();
        const selectedSector = filter.value;

        const dynamicOutput = datasets.filter(career => {
            const matchesSearch = career.name.toLowerCase().includes(query) || career.skills.toLowerCase().includes(query);
            const matchesSector = selectedSector === "all" || career.category === selectedSector;
            return matchesSearch && matchesSector;
        });

        renderCards(dynamicOutput);
    }

    search.addEventListener("input", liveFilterExecution);
    filter.addEventListener("change", liveFilterExecution);
    
    // Injected setup deployment execution 
    renderCards(datasets);
}

// 7. Interactive Form Client Side Validation Routines
function initContactValidation() {
    const form = document.getElementById("contactForm");
    const nameInput = document.getElementById("username");
    const emailInput = document.getElementById("useremail");
    const msgInput = document.getElementById("usermessage");
    const successBox = document.getElementById("successBox");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValid = true;

        if (nameInput.value.trim().length < 3) {
            document.getElementById("nameError").style.display = "block";
            isValid = false;
        } else {
            document.getElementById("nameError").style.display = "none";
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailInput.value.trim())) {
            document.getElementById("emailError").style.display = "block";
            isValid = false;
        } else {
            document.getElementById("emailError").style.display = "none";
        }

        if (msgInput.value.trim() === "") {
            document.getElementById("messageError").style.display = "block";
            isValid = false;
        } else {
            document.getElementById("messageError").style.display = "none";
        }

        if (isValid) {
            successBox.classList.remove("hidden");
            form.reset();
            setTimeout(() => {
                successBox.classList.add("hidden");
            }, 5000);
        }
    });
}