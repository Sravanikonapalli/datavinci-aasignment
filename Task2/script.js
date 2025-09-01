const selectAll = document.getElementById("selectAll");
const categoryCheckboxes = document.querySelectorAll(".category-checkbox");
const fruits = document.querySelectorAll(".fruit");
const vegetables = document.querySelectorAll(".vegetable");

selectAll.addEventListener("change", (e) => {
    const checked = e.target.checked;
    [...categoryCheckboxes, ...fruits, ...vegetables].forEach(cb => cb.checked = checked);
    [...categoryCheckboxes].forEach(cb => cb.indeterminate = false);
});

categoryCheckboxes.forEach(cb => {
    cb.addEventListener("change", () => {
        const category = cb.dataset.category;
        const items = category === "fruits" ? fruits : vegetables;
        items.forEach(i => i.checked = cb.checked);
        cb.indeterminate = false;
        updateSelectAll();
    });
});

[...fruits, ...vegetables].forEach(cb => {
    cb.addEventListener("change", () => {
        updateCategory("fruits", fruits);
        updateCategory("vegetables", vegetables);
        updateSelectAll();
    });
});

function updateCategory(category, items) {
    const categoryBox = document.querySelector(`.category-checkbox[data-category="${category}"]`);
    const allChecked = [...items].every(i => i.checked);
    const someChecked = [...items].some(i => i.checked);
    categoryBox.checked = allChecked;
    categoryBox.indeterminate = !allChecked && someChecked;
}

function updateSelectAll() {
    const allItems = [...fruits, ...vegetables];
    const allChecked = allItems.every(i => i.checked);
    const someChecked = allItems.some(i => i.checked);
    selectAll.checked = allChecked;
    selectAll.indeterminate = !allChecked && someChecked;
}
