"use client";

import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import EmailVerApi from "../actions/stepOneEmailVer";
import LeftContent from "./leftContent";
import { useMutation } from '@tanstack/react-query';
import Link from "next/link";

type EmailVerProps = {
  SendEmail: (email: string) => void;
  gonext: () => void;
  backMessage?: string;

};

export default function EmailVer({ SendEmail, gonext, backMessage }: EmailVerProps) {
  const { handleSubmit, control } = useForm({
    defaultValues: {
      email: "",
    },
  });

  console.log("backMessage", backMessage);


  function sendCode(data: { email: string }) {
    mutate(data.email);
    SendEmail(data.email);
  }

  const [ShowErrorMsg, setShowErrorMsg] = useState("");

  const { mutate } = useMutation({
    mutationFn: EmailVerApi,
    onSuccess: (suc => {
      console.log(suc, "suc");
      gonext()
    }),
    onError: (er => {
      console.log(er);
      setShowErrorMsg(er.message)

    })
  })

  return (
    <div className="flex min-h-screen w-full bg-white font-mono">
      {/* Left panel */}
      <LeftContent />

      {/* Right panel */}

      <div className="flex w-full items-center justify-center px-8 md:w-1/2">
        <div className="w-full max-w-[280px]">

          {backMessage && <h1>{backMessage}</h1>}
          <h2 className="mb-3 font-inter text-lg font-bold text-slate-900">
            Create Account
          </h2>

          <div className="mb-5 flex items-center gap-1.5">
            <span className="h-2 w-2 rotate-45 bg-blue-600 shadow-[0_0_8px_2px_rgba(37,99,235,0.45)]" />
            <span className="h-px flex-1 border-t border-dotted bg-blue-600" />
            <span className="h-2 w-2 rotate-45 border border-blue-600 bg-white" />
            <span className="h-px flex-1 border-t border-dotted bg-blue-600" />
            <span className="h-2 w-2 rotate-45 border border-blue-600 bg-white" />
            <span className="flex-1 border-t border-dotted border-blue-600 bg-white" />
            <span className="h-2 w-2 rotate-45 border border-blue-600 bg-white" />
          </div>


          <form onSubmit={handleSubmit(sendCode)}>
            <Controller
              name="email"
              control={control}
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email",
                },
              }}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    htmlFor={field.name}
                    className="mb-1 block text-[10px] text-slate-900"
                  >
                    Email
                  </FieldLabel>

                  <Input
                    {...field}
                    id={field.name}
                    type="email"
                    placeholder="user@example.com"
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                    className="mb-4 w-full rounded-none border border-slate-200 bg-slate-50 px-2 py-2 text-[10px] text-slate-700 placeholder:text-slate-400"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {ShowErrorMsg && (
              <p className=" rounded-lg   px-4 py-3 text-sm font-medium text-red-600">
                {ShowErrorMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full border border-blue-400 bg-blue-50 py-2 text-[10px] text-slate-900"
            >
              Next &nbsp;›
            </button>
          </form>

          <p className="mt-6 text-center text-[9px] text-slate-500">
            Already have an account?{" "}
            <Link href="/login" className="text-blue-600">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}