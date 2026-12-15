import { FormField } from "@/components/form-field";
import template from "./message-field.hbs?raw";

// Поведение как у FormField, отличается только разметка
export class MessageField extends FormField {
  static componentName = "MessageField";
  protected template = template;
}
