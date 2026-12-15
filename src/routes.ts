import { loginPage } from "@/pages/login";
import { registerPage } from "@/pages/register";
import { chatsPage, chatPage } from "@/pages/chats";
import {
  profilePage,
  profileAvatarPage,
  profileEditPage,
  profilePasswordPage,
} from "@/pages/profile";
import { notFoundPage, serverErrorPage } from "@/pages/error";
import type { Block } from "@/core/block";

type Routes = Record<string, Block>;

export const routes: Routes = {
  "/": loginPage,
  "/sign-up": registerPage,
  "/messenger": chatsPage,
  "/messenger/chat": chatPage,
  "/settings": profilePage,
  "/settings/avatar": profileAvatarPage,
  "/settings/edit": profileEditPage,
  "/settings/password": profilePasswordPage,
  "/404": notFoundPage,
  "/500": serverErrorPage,
};
