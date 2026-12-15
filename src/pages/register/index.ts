import { Block } from "@/core/block";
import type { BlockOwnProps } from "@/core/block";
import template from "./register.hbs?raw";

class RegisterPage extends Block<BlockOwnProps> {
  protected template = template;
}

export const registerPage = new RegisterPage();
