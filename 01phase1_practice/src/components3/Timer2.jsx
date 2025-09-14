// Example 2 — Side Effect + Cleanup (Timer)
import { useEffect, useState } from "react";


export default function Timer2() {
    const [seconds, setSeconds]= useState(0)
    
    useEffect(()=>{
        const interval = setInterval(()=>{
            setSeconds(prev => prev+1);
        }, 1000)
    

    // cleanup when component unmounts 

  return ()=>{
    clearInterval(interval);
    console.log("Timer stopped");
  };

},[]);
      return <h3>Timer running for {seconds} seconds </h3>
}