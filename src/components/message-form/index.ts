import { Form } from "@/components/form";
import type { BlockOwnProps } from "@/core/block";
import template from "./message-form.hbs?raw";

export class MessageForm extends Form<BlockOwnProps> {
  static componentName = "MessageForm";
  protected template = template;
}
