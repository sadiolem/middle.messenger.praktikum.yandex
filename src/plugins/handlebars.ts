import Handlebars from "handlebars";

import avatar from "@/components/avatar/avatar.hbs?raw";
import chatItem from "@/components/chat-item/chat-item.hbs?raw";
import chatSidebar from "@/components/chat-sidebar/chat-sidebar.hbs?raw";
import conversation from "@/components/conversation/conversation.hbs?raw";
import link from "@/components/link/link.hbs?raw";
import modal from "@/components/modal/modal.hbs?raw";
import profileFieldView from "@/components/profile-field/profile-field-view.hbs?raw";
import title from "@/components/title/title.hbs?raw";

import authLayout from "@/layouts/auth-layout.hbs?raw";
import profileLayout from "@/layouts/profile-layout.hbs?raw";

const partials = {
  avatar: avatar,
  "chat-item": chatItem,
  "chat-sidebar": chatSidebar,
  conversation: conversation,
  link: link,
  modal: modal,
  "profile-field-view": profileFieldView,
  title: title,
  "auth-layout": authLayout,
  "profile-layout": profileLayout,
};

export function registerPartials() {
  Object.entries(partials).forEach(([name, template]) => {
    Handlebars.registerPartial(name, template);
  });
}
