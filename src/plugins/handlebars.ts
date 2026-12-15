import Handlebars from "handlebars";
import { registerComponent } from "@/core/registerComponent";

import { Button } from "@/components/button";
import { Input } from "@/components/input";
import { FormField } from "@/components/form-field";
import { ProfileField } from "@/components/profile-field";
import { Message } from "@/components/message";
import { MessageField } from "@/components/message-field";
import { LoginForm } from "@/components/login-form";
import { RegisterForm } from "@/components/register-form";
import { ProfileEditForm } from "@/components/profile-edit-form";
import { ProfilePasswordForm } from "@/components/profile-password-form";
import { AvatarForm } from "@/components/avatar-form";
import { MessageForm } from "@/components/message-form";

import avatar from "@/components/avatar/avatar.hbs?raw";
import chatItem from "@/components/chat-item/chat-item.hbs?raw";
import chatSidebar from "@/components/chat-sidebar/chat-sidebar.hbs?raw";
import conversation from "@/components/conversation/conversation.hbs?raw";
import link from "@/components/link/link.hbs?raw";
import modal from "@/components/modal/modal.hbs?raw";
import profileFieldReadonly from "@/components/profile-field/profile-field-readonly.hbs?raw";
import title from "@/components/title/title.hbs?raw";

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

export function registerComponents() {
  registerComponent(Button);
  registerComponent(Input);
  registerComponent(FormField);
  registerComponent(LoginForm);
  registerComponent(RegisterForm);
  registerComponent(ProfileEditForm);
  registerComponent(ProfilePasswordForm);
  registerComponent(AvatarForm);
  registerComponent(MessageForm);
  registerComponent(ProfileField);
  registerComponent(Message);
  registerComponent(MessageField);
}
