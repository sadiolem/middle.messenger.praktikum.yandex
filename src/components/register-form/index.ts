import { Form } from "@/components/form";
import type { BlockOwnProps } from "@/core/block";
import template from "./register-form.hbs?raw";

export class RegisterForm extends Form<BlockOwnProps> {
  static componentName = "RegisterForm";
  protected template = template;
}
