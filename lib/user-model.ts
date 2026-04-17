import { Schema, model, models } from "mongoose";

export type UserDocument = {
  email: string;
  passwordHash: string;
  createdAt: Date;
};

const UserSchema = new Schema<UserDocument>(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

export const User = models.User || model<UserDocument>("User", UserSchema);
