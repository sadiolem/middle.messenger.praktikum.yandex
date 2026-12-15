import { Block } from "@/core/block";
import type { BlockOwnProps } from "@/core/block";
import template from "./form-field.hbs?raw";
import { validate, validateRequired } from "@/utils/validation";

interface FormFieldProps extends BlockOwnProps {
  name: string;
  label: string;
  type?: "text" | "password" | "email" | "search" | "tel";
  value?: string;
  error?: string;
  required?: boolean;
  onBlur?: () => void;
}

export class FormField extends Block<FormFieldProps> {
  static componentName = "FormField";
  protected template = template;

  constructor(props: FormFieldProps) {
    super({
      ...props,
      onBlur: () => this.validate(),
    });
  }

  public validate(): boolean {
    const value = this.getElement()?.querySelector("input")?.value ?? "";
    const error = this.getError(value);
    this.setProps({ value, error });

    return error === "";
  }

  private getError(value: string): string {
    const requiredError = validateRequired(value);
    if (requiredError) {
      return this.props.required ? requiredError : "";
    }
    return validate(this.props.name, value);
  }
}
