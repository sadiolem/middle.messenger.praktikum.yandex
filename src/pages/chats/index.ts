import { Block } from "@/core/block";
import type { BlockOwnProps } from "@/core/block";
import { chats } from "@/mocks/chats";
import { messages } from "@/mocks/messages";
import template from "./chats.hbs?raw";

// TODO: заменить на доменные типы чата и сообщения
type ChatPreview = (typeof chats)[number];

interface ChatsPageProps extends BlockOwnProps {
  chats: Array<ChatPreview & { active?: boolean }>;
  chat?: ChatPreview;
  messages?: typeof messages;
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
