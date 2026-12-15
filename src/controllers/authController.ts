export const authController = {
  login: (formValues: Record<string, unknown>) => {
    console.log("login", formValues);
  },
  register: (formValues: Record<string, unknown>) => {
    console.log("register", formValues);
  },
};
