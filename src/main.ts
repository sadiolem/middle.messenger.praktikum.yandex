import { registerPartials } from "@/plugins/handlebars";
import { routes } from "./routes";
import { registerComponents } from "@/components";
import "material-symbols/rounded.css";
import "@/styles/main.scss";

const root = document.getElementById("app");

if (!root) {
  throw new Error("Root (#app) element is missing");
}

registerPartials();
registerComponents();

const page = routes[window.location.pathname] ?? routes["/404"];
const pageElement = page.getElement?.() ?? null;

if (pageElement) {
  root.appendChild(pageElement);
}
