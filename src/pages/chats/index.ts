import { Block } from "@/core/block";
import type { BlockOwnProps } from "@/core/block";
import { mockChats } from "@/mocks/chats";
import { mockMessages } from "@/mocks/messages";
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

export const chatsPage = new ChatsPage({ chats: mockChats });

export const chatPage = new ChatsPage({
  chats: mockChats.map((chat) => ({
    ...chat,
    active: chat.id === activeChatId,
  })),
  chat: mockChats.find((chat) => chat.id === activeChatId),
  messages: mockMessages,
});
