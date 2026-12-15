import { Block } from "@/core/block";
import type { BlockOwnProps } from "@/core/block";
import { user } from "@/mocks/user";
import profileTemplate from "./profile.hbs?raw";
import profileEditTemplate from "./profile-edit.hbs?raw";
import profilePasswordTemplate from "./profile-password.hbs?raw";

// TODO: заменить на доменный тип пользователя
interface ProfilePageProps extends BlockOwnProps {
  user: typeof user;
  isAvatarModalOpen?: boolean;
}

class ProfilePage extends Block<ProfilePageProps> {
  protected template = profileTemplate;
}

class ProfileEditPage extends Block<ProfilePageProps> {
  protected template = profileEditTemplate;
}

class ProfilePasswordPage extends Block<ProfilePageProps> {
  protected template = profilePasswordTemplate;
}

export const profilePage = new ProfilePage({ user });

export const profileAvatarPage = new ProfilePage({
  user,
  isAvatarModalOpen: true,
});

export const profileEditPage = new ProfileEditPage({ user });

export const profilePasswordPage = new ProfilePasswordPage({ user });
