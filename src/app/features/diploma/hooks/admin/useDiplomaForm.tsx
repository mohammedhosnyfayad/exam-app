"use client"
import { useState } from "react";


export function useDiplomaForm(){
      const [pendingChange, setPendingChange] = useState(false);

      function onPendingChange(value : boolean){
setPendingChange(value)
console.log(value);

  }

  return {
    pendingChange, onPendingChange
  }

}