"use server";
import axios from "axios";
import { error } from "console";
export type Errors = {
  email?: string;
  sellerName?: string;
  message?: string;
};

export type FormState = {
  errors: Errors;
  success?: string;
  error?: string;
};

export async function SellerMsg( prevState: FormState, formData: FormData ): Promise<FormState> {
  const email = formData.get("email") as string;
  const sellerName = formData.get("sellerName") as string;
  const message = formData.get("message") as string;

  const errors: Errors = {};
  if (!email) errors.email = "email is required";
  if (!sellerName) errors.sellerName = "sellerName is required";
  if (!message) errors.message = "message is required";

  if (Object.keys(errors).length > 0) return { errors };

  try {
    const res = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/seller/seller-msg`,
      { email, sellerName, message },
      { validateStatus: () => true },
    );
    if (res.status === 201 ) return { errors: {}, success: res.data.message };
    else return { errors: {}, error: res.data.error || "something went wrong" };
  } catch (err: unknown) {
    console.log("server action error", err);
    return { errors: {}, error: "server action error, try later .." };
  }
}
export type PasswordErrors = {
  password?: string;
  confirmPassword?: string;
  matched?: boolean;
};
export type PasswordState = {
  errors?: PasswordErrors;
  success?: string;
  error?: string;
};
export async function SetPassword(id: string, prevState: PasswordState, formData: FormData): Promise<PasswordState> {
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");
  const errors: PasswordErrors = {};

  if (!password) errors.password = "Password is required";
  if (!confirmPassword) errors.confirmPassword = "Confirm password is required";
  else if (password && password !== confirmPassword) errors.matched = true;

  if (errors.password || errors.confirmPassword || errors.matched) return { errors };

  try {
    const res = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/seller/seller-verified`, { id, password }, { validateStatus: () => true });
    if (res.status !== 200) console.log("seller-verified rejected:", res.status, res.data);
    if (res.status === 200) return { errors: {}, success: res.data.message };
    return { errors: {}, error: res.data.message || "Something went wrong" };
  } catch (error) {
    console.error("server action error", error);
    return { errors: {}, error: "Server error, try later..." };
  }
}


export type EmailErrors = {
  email?: string;
}
export type EmailState = {
  errors?: EmailErrors;
  success?: string;
  error?: string;
}

export async function ForgotPassword(prevState: EmailState, formData: FormData): Promise<EmailState>{
  const email = formData.get('email');
  const errors: EmailErrors = {};
  if(!email) errors.email = 'Email is required';
  if(Object.keys(error).length > 0) return { errors };
  try {
    const res = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/seller/forgot-password`,{ email },{ validateStatus: () => true });
    if (res.data?.success) return { errors: {}, success: res.data.message };
    return { errors: {}, error: res.data?.error || "Something went wrong" };
  } catch (error) {
    console.log('Server Action Error', error);
    return { errors: {}, error: "Something went wrong. Try again later." };
  }
}