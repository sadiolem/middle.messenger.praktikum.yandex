import { Form } from "@/components/form";
import template from "./message-form.hbs?raw";

export class MessageForm extends Form {
  static componentName = "MessageForm";
  protected template = template;
}
