import { Form } from "@/components/form";
import template from "./register-form.hbs?raw";

export class RegisterForm extends Form {
  static componentName = "RegisterForm";
  protected template = template;

  protected validateForm(): boolean {
    const isValid = super.validateForm();
    const { password, password_repeat } = this.getFormValues();

    if (password !== password_repeat) {
      this.setFieldError("password_repeat", "Пароли не совпадают");
      return false;
    }

    return isValid;
  }
}
