import { Block } from "@/core/block";
import type { BlockOwnProps } from "@/core/block";
import { mockUser } from "@/mocks/user";
import type { User } from "@/models/user";
import profileTemplate from "./profile.hbs?raw";
import profileEditTemplate from "./profile-edit.hbs?raw";
import profilePasswordTemplate from "./profile-password.hbs?raw";

interface ProfilePageProps extends BlockOwnProps {
  user: User;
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

export const profilePage = new ProfilePage({ user: mockUser });

export const profileAvatarPage = new ProfilePage({
  user: mockUser,
  isAvatarModalOpen: true,
});

export const profileEditPage = new ProfileEditPage({ user: mockUser });

export const profilePasswordPage = new ProfilePasswordPage({ user: mockUser });
