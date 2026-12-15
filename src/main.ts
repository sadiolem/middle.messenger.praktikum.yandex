import { registerComponents, registerPartials } from "@/plugins/handlebars";
import { routes } from "./routes";
import "material-symbols/rounded.css";
import "@/styles/main.scss";

const root = document.getElementById("app");

if (!root) {
  throw new Error("Root (#app) element is missing");
}

registerPartials();
registerComponents();

const page = routes[window.location.pathname] ?? routes["/404"];
const pageElement = page.getElement();

if (!pageElement) {
  throw new Error("Page element for the route is missing");
}

root.appendChild(pageElement);
