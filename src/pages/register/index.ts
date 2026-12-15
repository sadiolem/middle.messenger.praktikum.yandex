import { Block } from "@/core/block";
import template from "./register.hbs?raw";

class RegisterPage extends Block {
  protected template = template;
}

export const registerPage = new RegisterPage();
