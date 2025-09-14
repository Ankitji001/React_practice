import { useState } from "react";

export default function ToggleGreeting(){
    const [visible, setVisible]= useState(true)
    return (
        <div>
            <button onClick={()=>setVisible(v=> !v)}>
                {visible ? 'Hide' : 'Show'}
                </button>

            {/* ternary */}
             { visible?<p>Hello -I am visivle!</p>: <p>Now hidden</p> }

            {/* short-circuit (renders only when condition true) */}
        {visible && <small> Short-circuted : visible is true</small>}
        </div>
    )
}