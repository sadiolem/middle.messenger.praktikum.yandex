import { Form } from "@/components/form";
import template from "./login-form.hbs?raw";
import { authController } from "@/controllers/authController";

export class LoginForm extends Form {
  static componentName = "LoginForm";
  protected template = template;

  protected submitForm() {
    authController.login(this.getFormValues());
  }
}
