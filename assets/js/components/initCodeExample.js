export function initCodeExample() {
    console.log("Hello world!");
    const postsList = document.querySelector(".js-posts");
    const viewButtons = document.querySelectorAll(".grid-post__view-button");

    viewButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const view = button.dataset.view;

            viewButtons.forEach((item) => {
                item.classList.remove("is-active");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("is-active");
            button.setAttribute("aria-pressed", "true");

            postsList.classList.toggle(
                "grid-post__list--rows",
                view === "rows",
            );
            postsList.classList.toggle(
                "grid-post__list--column",
                view === "column",
            );
        });
    });
    document.querySelectorAll(".js-datepicker").forEach((input) => {
        const field = input.closest(".grid-post__field");
        const calendarButton = field.querySelector(
            ".grid-post__field-calendar",
        );
        const clearButton = field.querySelector(".grid-post__field-clear");

        const formatDate = (date) => {
            const day = String(date.getDate()).padStart(2, "0");
            const month = String(date.getMonth() + 1).padStart(2, "0");
            const year = date.getFullYear();

            return `${day}_${month}_${year}`;
        };

        const parseDate = (value) => {
            if (!value || !value.includes("_")) return null;

            const [day, month, year] = value.split("_").map(Number);

            if (!day || !month || !year) return null;

            return new Date(year, month - 1, day);
        };

        const initialDate = parseDate(input.value);

        const datepicker = new AirDatepicker(input, {
            locale: {
                days: [
                    "Sunday",
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                ],
                daysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
                daysMin: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
                months: [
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
                ],
                monthsShort: [
                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun",
                    "Jul",
                    "Aug",
                    "Sep",
                    "Oct",
                    "Nov",
                    "Dec",
                ],
                today: "Today",
                clear: "Clear",
                firstDay: 0,
            },

            selectedDates: initialDate ? [initialDate] : [],

            dateFormat(date) {
                return formatDate(date);
            },

            navTitles: {
                days: "MMMM yyyy",
            },

            prevHtml: "«",
            nextHtml: "»",
            autoClose: true,

            onSelect({ date }) {
                if (date) {
                    input.value = formatDate(date);
                }
            },
        });

        calendarButton.addEventListener("click", () => {
            datepicker.show();
        });

        clearButton.addEventListener("click", () => {
            datepicker.clear();
            input.value = "";
        });
    });
}
