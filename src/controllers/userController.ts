import { userService } from "@/services/userService";

export const userController = {
  getUser: () => {
    return userService.getUser();
  },
  updateProfile: (formValues: Record<string, unknown>) => {
    console.log("updateProfile", formValues);
  },
  changePassword: (formValues: Record<string, unknown>) => {
    console.log("changePassword", formValues);
  },
  changeAvatar: (formValues: Record<string, unknown>) => {
    console.log("changeAvatar", formValues);
  },
};
