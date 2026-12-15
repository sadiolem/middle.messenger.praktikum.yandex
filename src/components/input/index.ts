import { Block } from "@/core/block";
import type { BlockOwnProps } from "@/core/block";
import template from "./input.hbs?raw";

interface InputProps extends BlockOwnProps {
  name: string;
  variant?: "filled" | "borderless";
  type?: "text" | "password" | "email" | "search" | "tel";
  value?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  onBlur?: (e: Event) => void;
}

export class Input extends Block<InputProps> {
  static componentName = "Input";
  protected template = template;
  protected events = {
    blur: (e: Event) => {
      this.props.onBlur?.(e);
    },
  };
}
