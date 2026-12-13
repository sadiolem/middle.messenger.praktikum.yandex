import { LoginPage } from "./pages/login/index";
import { RegisterPage } from "./pages/register/index";
import { ChatsPage, ChatPage } from "./pages/chats/index";
import {
  ProfilePage,
  ProfileAvatarPage,
  ProfileEditPage,
  ProfilePasswordPage,
} from "./pages/profile/index";
import { NotFoundPage, ServerErrorPage } from "./pages/error/index";
import type { Pages } from "./pages/types";

export const pages: Pages = {
  "/": LoginPage,
  "/sign-up": RegisterPage,
  "/messenger": ChatsPage,
  "/messenger/chat": ChatPage,
  "/settings": ProfilePage,
  "/settings/avatar": ProfileAvatarPage,
  "/settings/edit": ProfileEditPage,
  "/settings/password": ProfilePasswordPage,
  "/404": NotFoundPage,
  "/500": ServerErrorPage,
};
