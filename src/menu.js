function loadMenu() {
  const content = document.querySelector("#content");
  const menuBtn = document.querySelector("#menu");

  const btns = document.querySelectorAll("button");
  btns.forEach((b) => b.classList.remove("active"));
  menuBtn.classList.add("active");

  const h2 = document.createElement("h2");
  h2.textContent = "MENU";

  const starterDiv = document.createElement("div");
  starterDiv.className = "starters";

  const starterTitle = document.createElement("h3");
  starterTitle.textContent = "Starters";

  const starterList = document.createElement("ul");
  const item1 = document.createElement("li");
  const item2 = document.createElement("li");
  const item3 = document.createElement("li");

  item1.textContent = "Roasted garlic hummus — €7";
  item2.textContent = "Grilled halloumi — €9";
  item3.textContent = "Crispy potatoes — €6";

  starterList.append(item1, item2, item3);
  starterDiv.append(starterTitle, starterList);

  const mainDiv = document.createElement("div");
  starterDiv.className = "mains";

  const mainTitle = document.createElement("h3");
  mainTitle.textContent = "Mains";

  const mainList = document.createElement("ul");
  const item4 = document.createElement("li");
  const item5 = document.createElement("li");
  const item6 = document.createElement("li");

  item4.textContent = "Lemon herb chicken — €16";
  item5.textContent = "Mediterranean pasta — €15";
  item6.textContent = "Grilled sea bass — €21";

  mainList.append(item4, item5, item6);
  mainDiv.append(mainTitle, mainList);

  const dessertDiv = document.createElement("div");
  dessertDiv.className = "desserts";

  const dessertTitle = document.createElement("h3");
  dessertTitle.textContent = "Desserts";

  const dessertList = document.createElement("ul");
  const item7 = document.createElement("li");
  const item8 = document.createElement("li");

  item7.textContent = "Baklava — €6";
  item8.textContent = "Orange olive-oil cake — €7";

  dessertList.append(item7, item8);
  dessertDiv.append(dessertTitle, dessertList);

  content.append(h2, starterDiv, mainDiv, dessertDiv);
}

export { loadMenu };
