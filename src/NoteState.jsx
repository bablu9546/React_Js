import React from "react";
import noteContext from "./ContextData";

const NoteState=(props)=>{
    const state={
        "name":"Bablu",
        "clas":"5b"

    }
  return(
     <NoteState.Provider value={state}>
      {props.children}
     </NoteState.Provider>
  )
}
export default NoteState;