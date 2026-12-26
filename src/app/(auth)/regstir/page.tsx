"use client"
import ConfirmEmailTwo from "@/app/_comp/ConfirmEmailTwo";
import DataRegister from "@/app/_comp/DataRegister";
import EmailVer from "@/app/_comp/EmailVerOne";
import StepPassword from "@/app/_comp/StepPassword";
import React, { useReducer, useState } from "react";
type State = {
  username: string;
  firstName: string;
  lastName: string;
  phone: string;
};
type Action = {
  type: "UPDATE_USER_DATA";
  data: Partial<State>;
};

                const initialState = {
          username: "",

          firstName: "",
          lastName: "",
          phone: "",
    
                }
                function reducer(state: State, action: Action){
                    switch(action.type){
                        case "UPDATE_USER_DATA" :
                        return{
                            ...state,
                            ...action.data
                        };
                        default:{
                            return state
                        }
                    }
    
                }


export default function CreateAccount() {
  const [email , setemail ] = useState("")
  const [backMessage, setBackMessage] = useState("");
    function handleEmail (value : string): void{
      setemail(value)
    }
    console.log("parentemail" , email);
    const [crrunt , setcrunt] = useState(0)

function gonext(value?: number) {
  if (value !== undefined) {
    setcrunt(value)
  } else {
    setcrunt(crrunt + 1)
  }
}    
function timeplus() {
  setInterval(function () {
    console.log("test");
  }, 5000);
}


                    const [state , dispatch] = useReducer(reducer, initialState)
console.log("PARENT → step:", crrunt, "| email:", email, "| state:", state);
  return (
    <>
    {crrunt ===0  && <EmailVer backMessage={backMessage} SendEmail={handleEmail} gonext={gonext} />}
    {crrunt ===1  &&  <ConfirmEmailTwo time={timeplus} gonext={gonext} email={email}/> }
    {crrunt ===2  &&  <DataRegister gonext={gonext} dispatch={dispatch}/> }
    {crrunt ===3  &&  <StepPassword setBackMessage={setBackMessage} gonext={gonext}  state={state} email={email}/> }
        
    {/* <ConfirmEmailTwo time={timeplus} gonext={gonext} email={email}/> */}
   

    </>
  );
}