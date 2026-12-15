import { Form } from "@/components/form";
import template from "./message-form.hbs?raw";
import { chatController } from "@/controllers/chatController";

export class MessageForm extends Form {
  static componentName = "MessageForm";
  protected template = template;

  protected submitForm() {
    chatController.sendMessage(this.getFormValues());
  }
}
