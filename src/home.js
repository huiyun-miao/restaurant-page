function loadHome() {
  const content = document.querySelector("#content");

  const h1 = document.createElement("h1");
  h1.textContent = "EMBER & OLIVE";

  const p = document.createElement("p");
  p.textContent =
    "Where Mediterranean flavours meet the Nordic spirit, right in the heart of Helsinki.";

  const img = document.createElement("img");
  img.src =
    "https://images.unsplash.com/photo-1653611540493-b3a896319fbf?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  content.append(h1, p, img);
}

export { loadHome };
