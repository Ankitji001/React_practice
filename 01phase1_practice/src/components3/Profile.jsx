import { useState } from "react";
//Object State
export default function Profile(){
    const [ profile, setProfile]= useState({
        name:"Ankit",
        age:22,
        city:"Patna"
    });

    function updateCity(){
        // create a new object with updated city
        setProfile(prev=>({
            ...prev,
            city:"Delhi"
        }));
    }
    return(
        <div>
            <h3>Name: {profile.name}</h3>
            <p>Age: {profile.age}</p>
            <p>City:{profile.city}</p>
            <button onClick={updateCity}>Move to Delhi</button>
        </div>
    );
}