"use client";

import { SetPassword, PasswordState } from "@/app/actions/seller";
import Form from "next/form";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Suspense, useActionState } from "react";

function PasswordForm() {
  const params = useSearchParams();
  const id = params.get("id");
  const setPasswordByUserId = SetPassword.bind(null, id as string);
  const initialState: PasswordState = { errors: {} };
  const [state, formAction, isPending] = useActionState(setPasswordByUserId,initialState);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm px-4">
      <div className="mb-6 ">
        <Image alt="Logo" src={'/images/logo.png'} width={80} height={80} priority/>
      </div>
      <Form action={formAction} className="bg-white/30 backdrop-blur-xl shadow-xl rounded-2xl w-[320px] max-w-md p-6 border-white/40 text-center">
        <h2 className="text-xl font-semibold mb-4 text-white">
          Set Your Password
        </h2>
        <input type="password" name="password" placeholder="enter strong password"
          className="w-full mb-3 px-3 py-2 rounded-lg border border-white/40 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-green-600"
        />
        {state.errors?.password && <p className="text-red-500 text-sm ">{state.errors.password}</p>}
        
        <input type="password" name="confirmPassword" placeholder="Enter new confirm password"
          className="w-full mb-3 px-3 py-2 rounded-lg border border-white/40 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-green-600"
        />
        {state.errors?.confimPassword && <p className="text-red-500 text-sm ">{state.errors.confimPassword}</p>}

        {state.errors?.matched && <p className="text-red-500 text-sm">does not matched</p>}

        <button type="submit" disabled={isPending}
          className={`w-full py-2 rounded-lg text-white transition-all duration-200 ${isPending ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}`}
        >
          {isPending ? "Saving..." : "Save Password"}
        </button>

        <div className="flex justify-center items-center mt-2">
          {state.success && <p className="flex text-green-500 font-medium">{state.success}</p>}
          {state.error && <p className="flex text-red-500 font-medium">{state.error}</p>}
        </div>
      </Form>
    </div>
  );
}

export default function SetPasswordPage(){
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <PasswordForm />
    </Suspense>
  )
}