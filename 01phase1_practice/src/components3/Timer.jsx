// Example 1 — Run Once on Mount
import { useEffect, useState } from "react";
 export default function Timer(){
    const [ seconds, setSeconds]= useState(0);
    useEffect(()=>{
        console.log("Timer mounted")  
 
    }, [])// runs only once

    return <h3>Timer running for {seconds} seconds</h3>
 } 
    