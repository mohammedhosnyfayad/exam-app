export type RegisterState = {
  username: string;
  firstName: string;
  lastName: string;
  phone: string;
};

export type RegisterAction = {
  type: "UPDATE_USER_DATA";
  data: Partial<RegisterState>;
};

export type RegisterData = {
  firstName: string;
  lastName: string;
  username: string;
  phone: string;
};

export type ConfirmEmailData = {
  code: string;
  email: string;
};

export type PasswordData = {
  password: string;
  confirmPassword: string;
};