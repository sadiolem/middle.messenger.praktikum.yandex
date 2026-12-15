import { Block } from "@/core/block";
import type { BlockOwnProps } from "@/core/block";
import { FormField } from "@/components/form-field";

export abstract class Form<
  Props extends BlockOwnProps = BlockOwnProps,
> extends Block<Props> {
  protected events = {
    submit: (e: Event) => this.handleSubmit(e),
  };

  protected validateForm(): boolean {
    let isValid = true;

    this.children.forEach((child) => {
      if (child instanceof FormField) {
        const isFieldValid = child.validateField();
        if (!isFieldValid) {
          isValid = false;
        }
      }
    });

    return isValid;
  }

  protected getFormValues() {
    return Object.fromEntries(
      new FormData(this.getElement() as HTMLFormElement),
    );
  }

  protected setFieldError(fieldName: string, error: string) {
    this.children.forEach((child) => {
      if (child instanceof FormField && child.getFieldName() === fieldName) {
        child.setProps({ error });
      }
    });
  }

  private handleSubmit(e: Event) {
    e.preventDefault();

    const isValid = this.validateForm();

    if (isValid) {
      this.submitForm();
    }
  }

  protected abstract submitForm(): void;
}
