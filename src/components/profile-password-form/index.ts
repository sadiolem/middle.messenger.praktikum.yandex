import { Form } from "@/components/form";
import template from "./profile-password-form.hbs?raw";
import { userController } from "@/controllers/userController";

export class ProfilePasswordForm extends Form {
  static componentName = "ProfilePasswordForm";
  protected template = template;

  protected validateForm(): boolean {
    const isValid = super.validateForm();
    const { new_password, new_password_repeat } = this.getFormValues();

    if (new_password !== new_password_repeat) {
      this.setFieldError("new_password_repeat", "Пароли не совпадают");
      return false;
    }

    return isValid;
  }

  protected submitForm() {
    userController.changePassword(this.getFormValues());
  }
}
