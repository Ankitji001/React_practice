import { useState } from "react";
 export default function Counter(){
    const[ count, setCount]= useState(0)

    return (
        <div>
            <h4>Counter: {count}</h4>
            <button onClick={()=>setCount(c=>c+1)}>Increment</button>
            <button onClick={()=>setCount(c=>c-1)}>Decrement</button>
            <button onClick={()=>setCount(0)}>Reset</button>
            {/* increment by 5 using updater */}
            {/* <button onClick={()=> setCount(c=> c+5)}>Increment by 5 </button> */}
        </div>
    )
 }