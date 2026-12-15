import { Form } from "@/components/form";
import template from "./login-form.hbs?raw";

export class LoginForm extends Form {
  static componentName = "LoginForm";
  protected template = template;
}
