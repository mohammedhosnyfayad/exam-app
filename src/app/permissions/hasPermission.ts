import { Roles } from "./roles";

export const RolePermissions: Record<string, string[]> = {
  [Roles.USER]: [],

  [Roles.ADMIN]: [
    "DIPLOMA_VIEW",
    "EXAM_VIEW",
    "EXAM_CREATE",
    "EXAM_UPDATE",
    "QUESTION_VIEW",
    "QUESTION_CREATE",
    "QUESTION_UPDATE",
    "QUESTION_DELETE",
  ],

  [Roles.SUPER_ADMIN]: ["*"],
};