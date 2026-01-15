const products = document.querySelectorAll(".product-card");
const filterButtons = document.querySelectorAll(".dropdown a");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

let currentCategory = "all";

function applyFilter() {
    const keyword = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    products.forEach(product => {
        const category = product.dataset.category.toLowerCase();
        const name = product
            .querySelector(".product-name")
            .innerText
            .toLowerCase();

        const matchCategory =
            currentCategory === "all" || category === currentCategory;

        const matchSearch =
            keyword === "" || name.includes(keyword);

        if (matchCategory && matchSearch) {
            product.classList.remove("hide");
        } else {
            product.classList.add("hide");
        }
    });
}

/* MENU FILTER */
if (filterButtons.length) {
    filterButtons.forEach(btn => {
        btn.addEventListener("click", e => {
            e.preventDefault();
            const filter = btn.dataset.filter;
            if (filter) {
                currentCategory = filter.toLowerCase();
                applyFilter();
            }
        });
    });
}

/* SEARCH INPUT */
if (searchInput) {
    searchInput.addEventListener("input", applyFilter);
}

/* SEARCH BUTTON */
if (searchBtn) {
    searchBtn.addEventListener("click", applyFilter);
}
