import { useState } from "react";
import College from "./College";
import SubjectContext from "./ContextData";

export default function App(){

  const[subject,setSubject]=useState('English')
  return(
    <div style={{backgroundColor:'yellow', padding:10}}>
      <SubjectContext.Provider value={subject}>

        <select value={subject} onChange={(event)=>setSubject(event.target.value)}>
          <option value="Select Subject">Select Subject</option>
          <option value="Math"> Maths</option>
          <option value="English"> English</option>
          <option value="History"> History</option>
          <option value="Finance"> Finance</option>
        </select>
        <h1>Context API</h1>
        <button onClick={()=>setSubject('')}>Clear Subject</button>
        <College/>
      </SubjectContext.Provider>
    </div>
  )
}