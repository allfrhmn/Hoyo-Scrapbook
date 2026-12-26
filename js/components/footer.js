// =====================================
// Footer Component
// =====================================

function renderFooter() {

    const footer = document.getElementById("footer");

    if (!footer) {

        return;

    }

    const container =
        footer.querySelector(".footer-container");

    if (!container) {

        return;

    }

    // =====================================
    // Footer Content
    // =====================================

    container.innerHTML = `

        <div class="footer-brand">

            <a
                href="index.html"
                class="footer-logo"
            >
                HoYoverse Scrapbook
            </a>

            <p class="footer-description">

                A personal scrapbook for collecting
                characters from Genshin Impact,
                Honkai: Star Rail, and
                Zenless Zone Zero.

            </p>

        </div>


        <div class="footer-navigation">

            <div class="footer-column">

                <h3 class="footer-title">
                    Collection
                </h3>

                <a
                    href="collection.html"
                    class="footer-link"
                >
                    My Collection
                </a>

                <a
                    href="genshin.html"
                    class="footer-link"
                >
                    Genshin Impact
                </a>

                <a
                    href="hsr.html"
                    class="footer-link"
                >
                    Honkai: Star Rail
                </a>

                <a
                    href="zzz.html"
                    class="footer-link"
                >
                    Zenless Zone Zero
                </a>

            </div>


            <div class="footer-column">

                <h3 class="footer-title">
                    Navigation
                </h3>

                <a
                    href="index.html"
                    class="footer-link"
                >
                    Home
                </a>

                <a
                    href="genshin.html"
                    class="footer-link"
                >
                    Genshin
                </a>

                <a
                    href="hsr.html"
                    class="footer-link"
                >
                    HSR
                </a>

                <a
                    href="zzz.html"
                    class="footer-link"
                >
                    ZZZ
                </a>

            </div>

        </div>


        <div class="footer-bottom">

            <p class="footer-copyright">

                © ${new Date().getFullYear()}
                HoYoverse Scrapbook.
                Personal project.

            </p>

            <p class="footer-note">

                Not affiliated with HoYoverse.

            </p>

        </div>

    `;

}


// =====================================
// Initialize
// =====================================

document.addEventListener(
    "DOMContentLoaded",
    renderFooter
);