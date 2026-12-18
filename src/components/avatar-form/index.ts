import { Form } from "@/components/form";
import template from "./avatar-form.hbs?raw";
import { userController } from "@/controllers/userController";

export class AvatarForm extends Form {
  static componentName = "AvatarForm";
  protected template = template;

  protected submitForm() {
    userController.changeAvatar(this.getFormValues());
  }
}
