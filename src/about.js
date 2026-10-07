function loadAbout() {
  const content = document.querySelector("#content");
  const aboutBtn = document.querySelector("#about");

  const btns = document.querySelectorAll("button");
  btns.forEach((b) => b.classList.remove("active"));
  aboutBtn.classList.add("active");

  const aboutDiv = document.createElement("div");
  aboutDiv.id = "about";

  const p1 = document.createElement("p");
  const p2 = document.createElement("p");
  const p3 = document.createElement("p");
  p1.textContent =
    "Welcome to EMBER & OLIVE, a Mediterranean restaurant in the heart of Helsinki, where sun-soaked flavours meet the calm, modern spirit of the North.";
  p2.textContent =
    "Inspired by the shores of the Mediterranean, our kitchen brings together vibrant herbs, seasonal vegetables, olive oil, fresh seafood, and dishes cooked over an open flame. We believe great food is meant to be shared, enjoyed slowly, and accompanied by good conversation.";
  p3.textContent =
    "Our menu celebrates the warmth and simplicity of Mediterranean cooking while adding a touch of Nordic character. From intimate dinners to relaxed gatherings with friends, EMBER & OLIVE is a place to eat well, linger longer, and feel at home.";

  aboutDiv.append(p1, p2, p3);

  const contactDiv = document.createElement("div");
  contactDiv.id = "contact";

  const h1 = document.createElement("h1");
  h1.textContent = "CONTACT";
  const address = document.createElement("p");
  const email = document.createElement("a");
  const phone = document.createElement("a");

  address.textContent = "Arkadiankatu 1, 00100 Helsinki";
  email.href = "mailto:info@emberandolive.fi";
  email.textContent = "info@emberandolive.fi";
  phone.href = "tel:+358401234567";
  phone.textContent = "+358 40 123 4567";

  contactDiv.append(h1, address, email, phone);

  content.append(aboutDiv, contactDiv);
}

export { loadAbout };
