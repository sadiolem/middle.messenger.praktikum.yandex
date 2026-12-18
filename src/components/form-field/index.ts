import { Block } from "@/core/block";
import type { BlockOwnProps } from "@/core/block";
import type { InputType } from "@/components/input";
import template from "./form-field.hbs?raw";
import { getFieldFormatError } from "@/utils/validation";

interface FormFieldProps extends BlockOwnProps {
  name: string;
  label: string;
  type?: InputType;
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
      onBlur: () => this.validateField(),
    });
  }

  public getFieldName(): string {
    return this.props.name;
  }

  public validateField(): boolean {
    const value = this.getElement()?.querySelector("input")?.value ?? "";
    const error = this.getFieldError(value);
    this.setProps({ value, error });

    return error === "";
  }

  private getFieldError(value: string): string {
    if (!value.trim() && this.props.required) {
      return "Обязательное поле";
    }

    return getFieldFormatError(this.props.name, value);
  }
}
