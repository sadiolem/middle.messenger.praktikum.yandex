import { Block } from "@/core/block";
import type { BlockOwnProps } from "@/core/block";
import { chats } from "@/mocks/chats";
import { messages } from "@/mocks/messages";
import type { Chat, ChatMessage } from "@/models/chat";
import template from "./chats.hbs?raw";

interface ChatsPageProps extends BlockOwnProps {
  chats: Array<Chat & { active?: boolean }>;
  chat?: Chat;
  messages?: ChatMessage[];
}

class ChatsPage extends Block<ChatsPageProps> {
  protected template = template;
}

const activeChatId = 4;

export const chatsPage = new ChatsPage({ chats });

export const chatPage = new ChatsPage({
  chats: chats.map((chat) => ({
    ...chat,
    active: chat.id === activeChatId,
  })),
  chat: chats.find((chat) => chat.id === activeChatId),
  messages,
});
