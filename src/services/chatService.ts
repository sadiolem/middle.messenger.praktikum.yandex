import { mockChats } from "@/mocks/chats";
import { mockMessages } from "@/mocks/messages";

export const chatService = {
  getChats: () => mockChats,
  getMessages: () => mockMessages,
};
