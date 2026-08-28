// =====================================
// Scroll to Top Button
// =====================================

(function () {

    // Create button
    const button = document.createElement("button");

    button.className = "scroll-top";

    button.id = "scrollTop";

    button.innerHTML = "↑";

    button.setAttribute("aria-label", "Scroll to top");

    document.body.appendChild(button);

    // =====================================
    // Show/Hide on Scroll
    // =====================================

    let isVisible = false;

    window.addEventListener("scroll", () => {

        const scrollY = window.scrollY || window.pageYOffset;

        if (scrollY > 400 && !isVisible) {

            button.classList.add("is-visible");

            isVisible = true;

        } else if (scrollY <= 400 && isVisible) {

            button.classList.remove("is-visible");

            isVisible = false;

        }

    });

    // =====================================
    // Scroll to Top on Click
    // =====================================

    button.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

})();