// =====================================
// Navbar
// =====================================

(function () {

    const navbar = document.getElementById("navbar");

    if (!navbar) return;

    const currentPage =
        window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();

    const menu = [

        {
            name: "Home",
            href: "index.html"
        },

        {
            name: "Genshin",
            href: "genshin.html"
        },

        {
            name: "HSR",
            href: "hsr.html"
        },

        {
            name: "ZZZ",
            href: "zzz.html"
        },

        {
            name: "Collection",
            href: "collection.html"
        }

    ];

    const navigation = menu.map(item => {

        const active = currentPage === item.href
            ? "navbar-item navbar-item-active"
            : "navbar-item";

        return `
            <a
                class="${active}"
                href="${item.href}"
            >
                ${item.name}
            </a>
        `;

    }).join("");

    // =====================================
    // Get Current Theme
    // =====================================

    const currentTheme = localStorage.getItem("hoyoTheme") || "light";

    navbar.innerHTML = `

        <div class="navbar-container">

            <div class="navbar-brand">

                <div style="display:flex;align-items:center;gap:.75rem;">

                    <img
                        class="navbar-logo"
                        src="assets/shared/logos/hoyoverse.svg"
                        alt="Hoyo Scrapbook"
                        onerror="this.style.display='none'"
                    >

                    <span class="navbar-title">

                        Hoyo Scrapbook

                    </span>

                </div>

                <button
                    class="hamburger"
                    id="hamburgerToggle"
                    aria-label="Toggle navigation menu"
                    aria-expanded="false"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

            </div>

            <div class="navbar-navigation" id="navbarNavigation">

                ${navigation}

            </div>

            <div class="navbar-actions">

                <button
                    id="themeToggle"
                    class="theme-toggle"
                    aria-label="Toggle Light/Dark Mode"
                    title="Toggle Light/Dark Mode"
                >
                    ${currentTheme === "dark" ? "☀️" : "🌙"}
                </button>

            </div>

        </div>

    `;

    // =====================================
    // Hamburger Toggle Event
    // =====================================

    const hamburger = document.getElementById("hamburgerToggle");
    const navMenu = document.getElementById("navbarNavigation");

    if (hamburger && navMenu) {

        hamburger.addEventListener("click", () => {

            const isOpen = navMenu.classList.toggle("is-open");

            hamburger.classList.toggle("is-active");

            hamburger.setAttribute("aria-expanded", isOpen);

        });

        // Close menu when clicking a link
        navMenu.querySelectorAll(".navbar-item").forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("is-open");

                hamburger.classList.remove("is-active");

                hamburger.setAttribute("aria-expanded", "false");

            });

        });

    }

    // =====================================
    // Theme Toggle Event
    // =====================================

    const toggleButton = document.getElementById("themeToggle");

    if (toggleButton) {

        toggleButton.addEventListener("click", () => {

            const isDark = document.documentElement.getAttribute("data-theme") === "dark";

            if (isDark) {

                document.documentElement.removeAttribute("data-theme");

                localStorage.setItem("hoyoTheme", "light");

                toggleButton.textContent = "🌙";

                toggleButton.setAttribute("aria-label", "Switch to Dark Mode");

            } else {

                document.documentElement.setAttribute("data-theme", "dark");

                localStorage.setItem("hoyoTheme", "dark");

                toggleButton.textContent = "☀️";

                toggleButton.setAttribute("aria-label", "Switch to Light Mode");

            }

        });

    }

})();