import Handlebars from "handlebars";

import avatar from "@/partials/avatar/avatar.hbs?raw";
import chatItem from "@/partials/chat-item/chat-item.hbs?raw";
import chatSidebar from "@/partials/chat-sidebar/chat-sidebar.hbs?raw";
import conversation from "@/partials/conversation/conversation.hbs?raw";
import link from "@/partials/link/link.hbs?raw";
import modal from "@/partials/modal/modal.hbs?raw";
import profileFieldReadonly from "@/partials/profile-field-readonly/profile-field-readonly.hbs?raw";
import title from "@/partials/title/title.hbs?raw";

import authLayout from "@/layouts/auth-layout.hbs?raw";
import profileLayout from "@/layouts/profile-layout.hbs?raw";

const partials = {
  avatar,
  "chat-item": chatItem,
  "chat-sidebar": chatSidebar,
  conversation,
  link,
  modal,
  "profile-field-readonly": profileFieldReadonly,
  title,
  "auth-layout": authLayout,
  "profile-layout": profileLayout,
};

export function registerPartials() {
  Object.entries(partials).forEach(([name, template]) => {
    Handlebars.registerPartial(name, template);
  });
}
