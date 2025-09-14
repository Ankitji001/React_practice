import React from "react";
// function components (modern)
export function WelcomeFunction({name}){
    return <h3>Functional says : Hello, {name}</h3>

}
// class component (older style)
export class WelcomeClass extends React.Component{
    render(){
        return <h3>Class says: Hello, {this.props.name} </h3>
    }
} 