import { Form } from "@/components/form";
import template from "./avatar-form.hbs?raw";

export class AvatarForm extends Form {
  static componentName = "AvatarForm";
  protected template = template;
}
