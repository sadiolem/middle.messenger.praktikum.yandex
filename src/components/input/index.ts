import { Block } from "@/core/block";
import type { BlockOwnProps } from "@/core/block";
import template from "./input.hbs?raw";

export type InputType = "text" | "password" | "email" | "search" | "tel";

interface InputProps extends BlockOwnProps {
  name: string;
  variant?: "filled" | "borderless";
  type?: InputType;
  value?: string;
  placeholder?: string;
  ariaLabel?: string;
  onBlur?: () => void;
}

export class Input extends Block<InputProps> {
  static componentName = "Input";
  protected template = template;
  protected events = {
    blur: () => this.props.onBlur?.(),
  };
}
