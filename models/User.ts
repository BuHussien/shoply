import { Schema, model, models, Document } from "mongoose";

export enum Role {
  user = "user",
  seller = "seller",
  admin = "admin",
}

export interface IUser extends Document {
  email?: string;
  username?: string;
  password?: string;
  role: Role;
  verified: boolean;
}

const userSchema = new Schema<IUser>(
  {
    email: { type: String, sparse: true, trim: true },
    username: { type: String, trim: true },
    password: { type: String, trim: true, default: "" },
    role: { type: String, enum: Object.values(Role), required: true },
    verified: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const User = models?.User || model<IUser>("User", userSchema);

export default User;