import { Form } from "@/components/form";
import type { BlockOwnProps } from "@/core/block";
import template from "./avatar-form.hbs?raw";

export class AvatarForm extends Form<BlockOwnProps> {
  static componentName = "AvatarForm";
  protected template = template;
}
