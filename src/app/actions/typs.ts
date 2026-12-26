export type User = {
  id: string;
  username: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  profilePhoto: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
  role: "USER" | "ADMIN" | "SUPER_ADMIN";
  createdAt: string;
  updatedAt: string;
};

export type ProfileResponse = {
  status: boolean;
  payload: {
    user: User;
  };
};

export type ChangePasswordType = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};



export type EmailchangeType = {
  newEmail: string;
};

export type EmailchangeResponse = {
  message: string;
  code: string;
};

export type UpdateProfileType = {
  firstName: string;
  lastName: string;
  phone: string;
};