/* ===================================== */
/* Birthday Calendar Component */
/* ===================================== */

/*
    Global Component

    Usage:

    renderBirthdayCalendar(
        pageState.characters,
        "genshin"
    );

    renderBirthdayCalendar(
        pageState.agents,
        "zzz"
    );
*/


/* ===================================== */
/* State */
/* ===================================== */

const birthdayCalendarState = {

    month: new Date().getMonth(),

    year: new Date().getFullYear(),

    data: [],

    game: "",

};


/* ===================================== */
/* Constants */
/* ===================================== */

const BIRTHDAY_MONTHS = [

    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",

];

const BIRTHDAY_WEEKDAYS = [

    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",

];


/* ===================================== */
/* Main Renderer */
/* ===================================== */

function renderBirthdayCalendar(
    data = [],
    game = ""
) {

    const calendar = document.getElementById(
        "birthdayCalendar"
    );

    if (!calendar) {

        console.warn(
            "Birthday Calendar: #birthdayCalendar tidak ditemukan."
        );

        return;

    }


    /* --------------------------------- */
    /* Normalize Data */
    /* --------------------------------- */

    birthdayCalendarState.data =
        Array.isArray(data)
            ? data
            : [];

    birthdayCalendarState.game =
        game || "";


    /* --------------------------------- */
    /* Render */
    /* --------------------------------- */

    renderBirthdayCalendarLayout();

}


/* ===================================== */
/* Layout */
/* ===================================== */

function renderBirthdayCalendarLayout() {

    const calendar =
        document.getElementById(
            "birthdayCalendar"
        );

    if (!calendar) {

        return;

    }


    calendar.innerHTML = `

        <div class="birthday-calendar-header">

            <div class="birthday-calendar-heading">

                <p class="birthday-calendar-eyebrow">

                    Character Birthdays

                </p>

                <h2 class="birthday-calendar-title">

                    Birthday Calendar

                </h2>

                <p class="birthday-calendar-description">

                    Browse character birthdays throughout the year.

                </p>

            </div>

            <div class="birthday-calendar-navigation">

                <button
                    type="button"
                    class="birthday-calendar-button"
                    id="birthdayPrevious"
                    aria-label="Previous month"
                >

                    ◀

                </button>

                <button
                    type="button"
                    class="birthday-calendar-today"
                    id="birthdayToday"
                >

                    Today

                </button>

                <button
                    type="button"
                    class="birthday-calendar-button"
                    id="birthdayNext"
                    aria-label="Next month"
                >

                    ▶

                </button>

            </div>

        </div>

        <div class="birthday-calendar-month">

            <div class="birthday-calendar-month-heading">

                <h3
                    id="birthdayMonthTitle"
                    class="birthday-calendar-month-title"
                ></h3>

            </div>

            <div
                id="birthdayWeekdays"
                class="birthday-calendar-weekdays"
            ></div>

            <div
                id="birthdayDays"
                class="birthday-calendar-days"
            ></div>

        </div>

    `;


    /* --------------------------------- */
    /* Events */
    /* --------------------------------- */

    bindBirthdayCalendarEvents();


    /* --------------------------------- */
    /* Initial Render */
    /* --------------------------------- */

    renderBirthdayCalendarMonth();

}


/* ===================================== */
/* Events */
/* ===================================== */

function bindBirthdayCalendarEvents() {

    const previousButton =
        document.getElementById(
            "birthdayPrevious"
        );

    const todayButton =
        document.getElementById(
            "birthdayToday"
        );

    const nextButton =
        document.getElementById(
            "birthdayNext"
        );


    /* --------------------------------- */
    /* Previous */
    /* --------------------------------- */

    if (previousButton) {

        previousButton.addEventListener(
            "click",
            () => {

                birthdayCalendarState.month--;

                if (
                    birthdayCalendarState.month < 0
                ) {

                    birthdayCalendarState.month = 11;

                    birthdayCalendarState.year--;

                }

                renderBirthdayCalendarMonth();

            }
        );

    }


    /* --------------------------------- */
    /* Today */
    /* --------------------------------- */

    if (todayButton) {

        todayButton.addEventListener(
            "click",
            () => {

                const today = new Date();

                birthdayCalendarState.month =
                    today.getMonth();

                birthdayCalendarState.year =
                    today.getFullYear();

                renderBirthdayCalendarMonth();

            }
        );

    }


    /* --------------------------------- */
    /* Next */
    /* --------------------------------- */

    if (nextButton) {

        nextButton.addEventListener(
            "click",
            () => {

                birthdayCalendarState.month++;

                if (
                    birthdayCalendarState.month > 11
                ) {

                    birthdayCalendarState.month = 0;

                    birthdayCalendarState.year++;

                }

                renderBirthdayCalendarMonth();

            }
        );

    }

}


/* ===================================== */
/* Month Renderer */
/* ===================================== */

function renderBirthdayCalendarMonth() {

    const monthTitle =
        document.getElementById(
            "birthdayMonthTitle"
        );

    const weekdays =
        document.getElementById(
            "birthdayWeekdays"
        );

    const days =
        document.getElementById(
            "birthdayDays"
        );


    if (
        !monthTitle ||
        !weekdays ||
        !days
    ) {

        return;

    }


    const month =
        birthdayCalendarState.month;

    const year =
        birthdayCalendarState.year;


    /* --------------------------------- */
    /* Month Title */
    /* --------------------------------- */

    monthTitle.textContent =

        `${BIRTHDAY_MONTHS[month]} ${year}`;


    /* --------------------------------- */
    /* Weekdays */
    /* --------------------------------- */

    weekdays.innerHTML =

        BIRTHDAY_WEEKDAYS
            .map(
                day => `

                    <div class="birthday-calendar-weekday">

                        ${day}

                    </div>

                `
            )
            .join("");


    /* --------------------------------- */
    /* Calendar Days */
    /* --------------------------------- */

    days.innerHTML =

        createBirthdayCalendarDays(
            year,
            month
        );

}


/* ===================================== */
/* Create Calendar Days */
/* ===================================== */

function createBirthdayCalendarDays(
    year,
    month
) {

    const firstDay =
        new Date(
            year,
            month,
            1
        );


    const lastDay =
        new Date(
            year,
            month + 1,
            0
        );


    /*
        JavaScript:

        Sunday = 0
        Monday = 1
        ...
        Saturday = 6

        Kita ubah supaya:

        Monday = 0
        ...
        Sunday = 6
    */

    let startingDay =
        firstDay.getDay() - 1;


    if (startingDay < 0) {

        startingDay = 6;

    }


    const totalDays =
        lastDay.getDate();


    const totalCells =
        Math.ceil(
            (startingDay + totalDays) / 7
        ) * 7;


    let html = "";


    for (
        let cell = 0;
        cell < totalCells;
        cell++
    ) {

        const dayNumber =
            cell - startingDay + 1;


        /* --------------------------------- */
        /* Empty Cell */
        /* --------------------------------- */

        if (
            dayNumber < 1 ||
            dayNumber > totalDays
        ) {

            html += `

                <div
                    class="
                        birthday-calendar-day
                        birthday-calendar-day-empty
                    "
                ></div>

            `;

            continue;

        }


        /* --------------------------------- */
        /* Birthday Data */
        /* --------------------------------- */

        const birthdays =
            getBirthdaysForDate(
                month,
                dayNumber
            );


        /* --------------------------------- */
        /* Today */
        /* --------------------------------- */

        const isToday =
            isCurrentDate(
                year,
                month,
                dayNumber
            );


        const todayClass =
            isToday
                ? " birthday-calendar-day-today"
                : "";


        /* --------------------------------- */
        /* Birthday Content */
        /* --------------------------------- */

        const birthdayContent =
            birthdays.length > 0
                ? birthdays
                    .map(
                        character =>
                            createBirthdayCharacter(
                                character
                            )
                    )
                    .join("")
                : `

                    <div class="birthday-calendar-empty">

                        —

                    </div>

                `;


        /* --------------------------------- */
        /* Cell */
        /* --------------------------------- */

        html += `

            <article
                class="
                    birthday-calendar-day
                    ${todayClass}
                "
            >

                <div class="birthday-calendar-date">

                    ${dayNumber}

                </div>

                <div class="birthday-calendar-characters">

                    ${birthdayContent}

                </div>

            </article>

        `;

    }


    return html;

}


/* ===================================== */
/* Birthday Lookup */
/* ===================================== */

function getBirthdaysForDate(
    month,
    day
) {

    const targetMonth =
        String(month + 1)
            .padStart(2, "0");


    const targetDay =
        String(day)
            .padStart(2, "0");


    const target =
        `${targetMonth}-${targetDay}`;


    return birthdayCalendarState.data
        .filter(
            item => {

                const birthday =
                    normalizeBirthday(
                        item?.birthday
                    );


                return birthday === target;

            }
        );

}


/* ===================================== */
/* Normalize Birthday */
/* ===================================== */

function normalizeBirthday(
    birthday
) {

    if (
        birthday === null ||
        birthday === undefined
    ) {

        return "";

    }


    const value =
        String(birthday)
            .trim();


    if (!value) {

        return "";

    }


    /*
        Supported:

        MM-DD
        MM/DD
        YYYY-MM-DD
        YYYY/MM/DD
    */


    const match =
        value.match(
            /^(?:(\d{4})[-/])?(\d{1,2})[-/](\d{1,2})$/
        );


    if (!match) {

        return "";

    }


    const month =
        Number(match[2]);


    const day =
        Number(match[3]);


    if (
        month < 1 ||
        month > 12 ||
        day < 1 ||
        day > 31
    ) {

        return "";

    }


    return (

        String(month)
            .padStart(2, "0")

        +

        "-"

        +

        String(day)
            .padStart(2, "0")

    );

}


/* ===================================== */
/* Character Renderer */
/* ===================================== */

function createBirthdayCharacter(
    character
) {

    const name =
        character?.name
            ? String(character.name)
            : "Unknown";


    const slug =
        character?.slug
            ? String(character.slug)
            : "";


    const image =
        getBirthdayImage(
            slug,
            birthdayCalendarState.game
        );


    /*
        Kalau slug kosong, jangan menghasilkan
        src yang aneh.
    */

    const imageElement =
        image

            ? `

                <img
                    class="birthday-calendar-character-image"
                    src="${image}"
                    alt="${escapeBirthdayHTML(name)}"
                    loading="lazy"
                    onerror="this.style.display='none'"
                >

            `

            : "";


    return `

        <div class="birthday-calendar-character">

            ${imageElement}

            <span class="birthday-calendar-character-name">

                ${escapeBirthdayHTML(name)}

            </span>

        </div>

    `;

}


/* ===================================== */
/* Birthday Image */
/* ===================================== */

function getBirthdayImage(
    slug,
    game
) {

    if (!slug) {

        return "";

    }


    if (
        game === "genshin"
    ) {

        return (

            `assets/genshin/characters/icons/${slug}.webp`

        );

    }


    if (
        game === "zzz"
    ) {

        return (

            `assets/zzz/agents/icons/${slug}.webp`

        );

    }


    return "";

}


/* ===================================== */
/* Current Date */
/* ===================================== */

function isCurrentDate(
    year,
    month,
    day
) {

    const today =
        new Date();


    return (

        today.getFullYear() === year &&

        today.getMonth() === month &&

        today.getDate() === day

    );

}


/* ===================================== */
/* Escape HTML */
/* ===================================== */

function escapeBirthdayHTML(
    value
) {

    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}