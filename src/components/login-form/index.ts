import { Form } from "@/components/form";
import type { BlockOwnProps } from "@/core/block";
import template from "./login-form.hbs?raw";

export class LoginForm extends Form<BlockOwnProps> {
  static componentName = "LoginForm";
  protected template = template;
}
