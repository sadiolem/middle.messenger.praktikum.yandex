import { Form } from "@/components/form";
import type { BlockOwnProps } from "@/core/block";
import type { User } from "@/models/user";
import template from "./profile-edit-form.hbs?raw";
import { userController } from "@/controllers/userController";

interface ProfileEditFormProps extends BlockOwnProps {
  user: User;
}

export class ProfileEditForm extends Form<ProfileEditFormProps> {
  static componentName = "ProfileEditForm";
  protected template = template;

  protected submitForm() {
    userController.updateProfile(this.getFormValues());
  }
}
