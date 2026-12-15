import { Block } from "@/core/block";
import template from "./login.hbs?raw";

class LoginPage extends Block {
  protected template = template;
}

export const loginPage = new LoginPage();
