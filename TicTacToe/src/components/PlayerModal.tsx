import React, { useState } from 'react'
type PlayerModalProp={
    currentName:string,
    save:(newName:string)=>void,
    close:()=>void
}
export default function PlayerModal({currentName,save,close}:PlayerModalProp) {
    const [name,setName]=useState(currentName);
  return (
    <div className="playerForm">
        <label htmlFor="name"></label>
        <input type="text" name="" id="" className="name" value={name} onChange={(e)=>setName(e.target.value)} />
        <div className="formButtons">
            <button className="saveButton" onClick={()=>{save(name);close()}}>Save</button>
            <button className="cancelButton" onClick={()=>close()}>Cancel</button>
        </div>
    </div>
  )
}
