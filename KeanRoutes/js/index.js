//Navigation search bar: filters navbar entries as the user types
const navSearchBar = document.getElementById("navigationBarSearchBar");
const navNoResults = document.getElementById("navNoResults");

function filterNavbar() {
  const keyword = navSearchBar.value.toLowerCase().trim();
  const navigation_bar = document.getElementById("navigation_bar");
  const categories = navigation_bar.children; //top-level <li> tabs (Buildings, Food, Events, Other)

  //"searching" class opens every matching category as a results column (see style.css)
  navigation_bar.classList.toggle("searching", keyword !== "");

  let totalMatches = 0;

  for (const category of categories) {
    const label = category.querySelector("a").textContent.toLowerCase();
    const categoryMatches = keyword !== "" && label.includes(keyword); //typing "food" shows all food
    const entries = category.querySelectorAll("li");
    let entryMatches = 0;

    entries.forEach(entry => {
      //textContent includes the hidden description <p>, so descriptions are searchable too
      const show = keyword === "" || categoryMatches || entry.textContent.toLowerCase().includes(keyword);
      entry.style.display = show ? "" : "none";
      if (show) entryMatches++;
    });

    category.style.display = (keyword === "" || entryMatches > 0) ? "" : "none";
    totalMatches += entryMatches;
  }

  //Empty state
  if (navNoResults) {
    navNoResults.hidden = !(keyword !== "" && totalMatches === 0);
    navNoResults.textContent = `No places match "${navSearchBar.value.trim()}".`;
  }
}

//"input" also catches paste, autofill and clearing the field
navSearchBar.addEventListener("input", filterNavbar);

//Escape clears the search
navSearchBar.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    navSearchBar.value = "";
    filterNavbar();
  }
});