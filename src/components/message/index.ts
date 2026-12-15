import { Block } from "@/core/block";
import type { BlockOwnProps } from "@/core/block";
import type { ChatMessage } from "@/models/chat";
import template from "./message.hbs?raw";

interface MessageProps extends BlockOwnProps {
  message: ChatMessage;
}

export class Message extends Block<MessageProps> {
  static componentName = "Message";
  protected template = template;
}
