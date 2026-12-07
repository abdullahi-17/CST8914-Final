const categoryFilter = document.querySelector("#category-filter");
const programCards = document.querySelectorAll(".card[data-category]");
const programCount = document.querySelector("#program-count");

function filterPrograms() {
  const category = categoryFilter.value;
  let count = 0;

  for (const card of programCards) {
    const matches = category === "all" || card.dataset.category === category;
    card.hidden = !matches;
    if (matches) {
      count += 1;
    }
  }

  const noun = count === 1 ? "program" : "programs";
  const categoryName = categoryFilter.selectedOptions[0]?.textContent;
  // Include the category so equally sized filters produce distinct announcements.
  if (category === "all") {
    programCount.textContent = count + " " + noun + " found.";
  } else if (count === 0) {
    programCount.textContent = "No programs match this category. Choose a different category.";
  } else {
    programCount.textContent = count + " " + noun + " found in " + categoryName + ".";
  }
}

categoryFilter.addEventListener("change", filterPrograms);
filterPrograms();
