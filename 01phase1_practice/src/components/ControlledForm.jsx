import { useState } from "react";

export default function ControlledForm(){
    const [ name, setName]= useState('')
    function handleSubmit(e){
        e.preventDefault()
        alert('Submitted: '+ name)
        setName('')
    }
    return (
        <form onClick={handleSubmit}>
            <label >
                Name:
                <input value={name} onChange={e=> setName(e.target.value)} placeholder="Type your name" /> 
            </label>
            <button type="submit">Submit</button>
        </form>
    )
}