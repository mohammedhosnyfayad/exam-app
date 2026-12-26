
"use client";

import React, { useEffect, useState, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";

import EmailVerApi, { ConfirmEmail } from "../actions/stepOneEmailVer";
import LeftContent from "./leftContent";

// Props
type StepTwoProps = {
  email: string;
gonext: (step: number) => void;
time: () => void;

};
export default function ConfirmEmailTwo({ email, gonext }: StepTwoProps) {

  // Refs
  const dataRef = useRef<(HTMLInputElement | null)[]>([]);
  const values = useRef<string[]>([]);

  // Form
  const { handleSubmit, control, setValue, setError } = useForm<{ code: string }>();

  const val = [1, 2, 3, 4, 5, 6];

  // States
  const [timeSt, settime] = useState(60);
  const [ShowErrorMsg, setShowErrorMsg] = useState("");
  const [count, setcount] = useState(5);

  // Handle code input
  function handelCode(event: React.ChangeEvent<HTMLInputElement>, index: number) {
    values.current[index] = event.target.value;

    if (event.target.value && dataRef.current[index + 1]) {
      dataRef.current[index + 1]?.focus();


    }

    if (event.target.value === "" && dataRef.current[index] && index > 0) {
      dataRef.current[index - 1]?.focus();
    }

    setValue("code", values.current.join(""));
    console.log(values);
    // console.log(values.current.join(""));
  }

  // Handle pasted code
  function handelpast(e: React.ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();

    const pastvalue = e.clipboardData.getData("text");
    const digits = pastvalue.split("");

    digits.forEach(function (ele, index) {
      values.current[index] = ele;
      dataRef.current[index]!.value = ele;
    });

    setValue("code", values.current.join(""));
  }

  // Confirm code request
  const { mutate, error } = useMutation({
    mutationFn: ConfirmEmail,

    onSuccess: ((data) => {
      gonext(2);
      console.log("STEP2 verified OK:", data);
    }),

    onError: ((ErrorMsg) => {
      setShowErrorMsg(ErrorMsg.message);
      console.log(ErrorMsg.message);
    })
  });
  type ConfirmEmailData = {
    code: string;
    email: string;
  };
  // Submit code
  function EnterCode(alldata: { code: string }) {
    mutate({
      code: alldata.code,
      email: email,
    });
  }
  // Edit email
  function EditEmail() {
    gonext(0);
  }

  // Countdown timer
  useEffect(() => {
    if (count === 0) return;

    const id = setTimeout(() => {
      setcount((val) => {
        return val - 1;
      });
    }, 1000);

    return () => clearTimeout(id);
  }, [count]);

  // Resend code
  async function resndCode() {
    try {
      setcount(60);
      const sendCodeAgin = await EmailVerApi(email);

    } catch (error) {
      console.log(error);
    }
  }

  // UI
  return (
    <div className="flex min-h-screen w-full bg-white font-mono">

      {/* Left panel */}
      <LeftContent />

      {/* Right panel */}
      <div className="flex w-full items-center justify-center px-8 md:w-1/2">

        <div className="w-full max-w-[280px]">

          {/* Progress steps */}
          <div className="mb-5 flex items-center gap-1.5">
            <span className="h-2 w-2 rotate-45 bg-blue-600" />
            <span className="h-px flex-1  bg-blue-600" />
            <span className="h-2.5 w-2.5 rotate-45 bg-blue-600 shadow-[0_0_8px_2px_rgba(37,99,235,0.45)]" />
            <span className="h-px flex-1 border-t border-dotted bg-blue-600" />
            <span className="h-2 w-2 rotate-45 border border-blue-600 bg-white" />
            <span className="flex-1 border-t border-dotted border-blue-400" />
            <span className="h-2 w-2 rotate-45 border border-blue-600 bg-white" />
          </div>

          {/* Page title */}
          <h2 className="mb-3 text-lg font-bold text-slate-900">
            Create Account
          </h2>

          <h3 className="mb-3 text-lg font-bold text-blue-600">
            Verfiy OTP
          </h3>

          {/* Email info */}
          <p className="text-[10px] w-full mb-3">
            <span>Please enter the 6-digits code we have sent to:</span>
            {email}
            <button
              type="button"
              onClick={EditEmail}
              className="text-blue-600 underline"
            >
              Edit
            </button>
          </p>

          {/* Code form */}
          <form onSubmit={handleSubmit(EnterCode)}>

            <Field>

              {/* Code inputs */}
              <div className="flex gap-2 w-full justify-center">
                {val.map((inp, index) => {
                  return (
                    <React.Fragment key={index}>
                      <Input
                        key={index}
                        type="text"
                        maxLength={1}
                        ref={(elemnt) => {
                          dataRef.current[index] = elemnt;
                        }}
                        onChange={(event) => {
                          handelCode(event, index);
                        }}
                        onPaste={handelpast}
                        placeholder="user@example.com"
                        autoComplete="off"
                        className="mb-0 h-[35px] w-[35px] rounded-none border-blue-400 focus-visible:ring-[0px] focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:ring-offset-0 text-center px-2 py-2 text-[10px] text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-0"
                      />
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Error message */}
              {ShowErrorMsg && (
                <p className="text-red-500 text-sm mt-2 text-center">
                  {ShowErrorMsg}
                </p>
              )}

            </Field>

            {/* Resend code timer */}
            {count === 0 ?
              <p className="mt-6 mb-3 text-center text-[9px] text-slate-500">
                You can request another code in: <button onClick={resndCode} type="button">send</button>
              </p>
              :
              <p className="mt-6 mb-3 text-center text-[9px] text-slate-500">
                You can request another code in: {count}
              </p>
            }

            {/* Next button */}
            <button
              type="submit"
              className="w-full border border-blue-400 bg-blue-50 py-2 text-[10px] text-slate-900"
            >
              Next &nbsp;›
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}
