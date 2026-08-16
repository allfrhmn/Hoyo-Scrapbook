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

    navbar.innerHTML = `

        <div class="navbar-container">

            <div class="navbar-brand">

                <img
                    class="navbar-logo"
                    src="assets/shared/logos/hoyoverse.svg"
                    alt="Hoyo Scrapbook"
                >

                <span class="navbar-title">

                    Hoyo Scrapbook

                </span>

            </div>

            <div class="navbar-navigation">

                ${navigation}

            </div>

            <div class="navbar-actions">

            </div>

        </div>

    `;

})();