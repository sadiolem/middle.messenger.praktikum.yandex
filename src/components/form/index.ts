import { Block, type BlockOwnProps } from "@/core/block";
import { FormField } from "@/components/form-field";

export abstract class Form<T extends BlockOwnProps> extends Block<T> {
  protected events = {
    submit: (e: Event) => this.handleSubmit(e),
  };

  private handleSubmit(e: Event) {
    e.preventDefault();

    const formData = new FormData(e.target as HTMLFormElement);

    console.log("Form data:", Object.fromEntries(formData.entries()));

    this.children.forEach((child) => {
      if (child instanceof FormField) {
        child.validate();
      }
    });
  }
}
