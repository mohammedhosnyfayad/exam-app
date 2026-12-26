import "next-auth";
import "next-auth/jwt";

type Role = "USER" | "ADMIN" | "SUPER_ADMIN";

declare module "next-auth" {
  interface Session {
    id: string;
    username: string;
    role: Role;
  }

  interface User {
    id: string;
    token: string;
    username: string;
    role: Role;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    token: string;
    username: string;
    role: Role;
  }
}