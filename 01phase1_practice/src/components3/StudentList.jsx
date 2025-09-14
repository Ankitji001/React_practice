import { useState } from "react";

export default function StudentList(){
    const [student, setObject]= useState([
        {name:"ankit",roll:22},
        {name:"jaau", roll: 90}
    
    ]);
    
    function updateStudent(){
        setObject(prev=>[
            ...prev,
            {name:"R",roll:41} 
            ]);
    }
    return(
        <div>
            <h3>New Student</h3>
            <ul>

            {student.map((item, index)=>(
                <li key={index}>{item.name} and {item.roll}</li>
            ))}
            </ul>
            <button onClick={updateStudent}>Add Student</button>
        </div>
    );
}