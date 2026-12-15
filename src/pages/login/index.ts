import { Block } from "@/core/block";
import type { BlockOwnProps } from "@/core/block";
import template from "./login.hbs?raw";

class LoginPage extends Block<BlockOwnProps> {
  protected template = template;
}

export const loginPage = new LoginPage();
