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

export function registerComponents() {
  registerComponent(Button);
  registerComponent(Input);
  registerComponent(FormField);
  registerComponent(ProfileField);
  registerComponent(Message);
  registerComponent(MessageField);
  registerComponent(LoginForm);
  registerComponent(RegisterForm);
  registerComponent(ProfileEditForm);
  registerComponent(ProfilePasswordForm);
  registerComponent(AvatarForm);
  registerComponent(MessageForm);
}
