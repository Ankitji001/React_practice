// Example 3 — Fetch Data on Mount

import { useEffect,useState } from "react";
export default function Users(){
    const [users, setUsers]= useState([]);

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res=> res.json())
        .then(data=> setUsers(data));
    },[]);  // runs once

    return (
        <div>
            <h3>Users List</h3>
            <ul>
                {users.map(user=>(
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>
        </div>
    )
}