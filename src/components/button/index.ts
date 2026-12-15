import { Block } from "@/core/block";
import type { BlockOwnProps } from "@/core/block";
import template from "./button.hbs?raw";

interface ButtonProps extends BlockOwnProps {
  variant?: "text" | "icon" | "round";
  danger?: boolean;
  ariaLabel?: string;
  icon?: string;
  text?: string;
  type?: "button" | "submit" | "reset";
}

export class Button extends Block<ButtonProps> {
  static componentName = "Button";
  protected template = template;
}
