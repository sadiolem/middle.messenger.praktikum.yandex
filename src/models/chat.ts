export interface Chat {
  id: number;
  title: string;
  avatar: null | string;
  unread_count: number;
  last_message: ChatLastMessage;
}

export type ChatMessage = ChatTextMessage | ChatImageMessage;

interface ChatMessageBase {
  id: number;
  time: string;
  is_own: boolean;
  is_read?: boolean;
}

interface ChatTextMessage extends ChatMessageBase {
  type: "text";
  content: string;
}

interface ChatImageMessage extends ChatMessageBase {
  type: "image";
  image: string;
}

interface ChatLastMessage {
  content: string;
  time: string;
  is_own: boolean;
}
