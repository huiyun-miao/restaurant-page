import "./styles.css";
import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./about.js";

loadHome();

const content = document.querySelector("#content");

const homeBtn = document.querySelector("#home");
const menuBtn = document.querySelector("#menu");
const aboutBtn = document.querySelector("#about");

homeBtn.addEventListener("click", () => {
  content.textContent = "";
  loadHome();
});

menuBtn.addEventListener("click", () => {
  content.textContent = "";
  loadMenu();
});

aboutBtn.addEventListener("click", () => {
  content.textContent = "";
  loadAbout();
});
