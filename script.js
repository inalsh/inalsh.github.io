// ===== Project filter by technology =====
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll("#myprojects .project-card");
const noResult = document.querySelector(".no-result");
 
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const filter = button.dataset.filter;
 
        // Highlight the selected button
        filterButtons.forEach(function (b) {
            b.classList.remove("active");
        });
        button.classList.add("active");
 
        // Show only the projects that use the selected technology
        let visibleCount = 0;
        projectCards.forEach(function (card) {
            const techs = card.dataset.tech.split(" ");
            const show = filter === "all" || techs.includes(filter);
            card.hidden = !show;
            if (show) {
                visibleCount++;
            }
        });
 
        noResult.hidden = visibleCount > 0;
    });
});
 