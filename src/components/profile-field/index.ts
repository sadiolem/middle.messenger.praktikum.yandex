import { FormField } from "@/components/form-field";
import template from "./profile-field.hbs?raw";

// Поведение как у FormField, отличается только разметка
export class ProfileField extends FormField {
  static componentName = "ProfileField";
  protected template = template;
}
