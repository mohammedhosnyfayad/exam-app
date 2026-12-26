import { AuthOption } from "@/app/nextauth/authOptiosn";
import NextAuth from "next-auth";

const handelr = NextAuth(AuthOption) 

export {handelr as GET , handelr as POST}