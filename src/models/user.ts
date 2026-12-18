export interface User {
  id: number;
  email: string;
  login: string;
  first_name: string;
  second_name: string;
  display_name: string;
  phone: string;
  avatar: null | string;
}

export interface UserPasswordChange {
  old_password: string;
  new_password: string;
}
