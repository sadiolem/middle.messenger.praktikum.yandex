import { Form } from "@/components/form";
import type { BlockOwnProps } from "@/core/block";
import template from "./profile-password-form.hbs?raw";

export class ProfilePasswordForm extends Form<BlockOwnProps> {
  static componentName = "ProfilePasswordForm";
  protected template = template;
}
