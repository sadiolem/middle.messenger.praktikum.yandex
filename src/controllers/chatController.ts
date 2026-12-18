import { chatService } from "@/services/chatService";

export const chatController = {
  getChats: () => {
    return chatService.getChats();
  },
  getMessages: () => {
    return chatService.getMessages();
  },
  sendMessage: (formValues: Record<string, unknown>) => {
    console.log("sendMessage", formValues);
  },
};
