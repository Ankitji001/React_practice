
import Greeting from './components/Greeting'
import { WelcomeFunction } from './components/FunctionalVsClass';
import Card from './components/Card';
import Counter from './components/Counter';
import ControlledForm from './components/ControlledForm';
import ToggleGreeting from './components/ToggleGreeting';
import Todolist from './components/TodoList';
import Greeting2 from './components2/Greeting2';
import UserCard from './components2/UserCard2';
import Profile from './components3/Profile';
import TodoList1 from './components3/TodoList';
import StudentList from './components3/StudentList';
import Timer from './components3/Timer';
import Timer2 from './components3/Timer2';
import Users from './components3/Users';
import './App.css'
import React, { createContext, useContext, useState } from "react";

// 1️⃣ Create the Context
const UserContext = createContext();
function App() {
  

  const [user, setUser] = useState("Ankit");
  return (

      <div style={{padding:20, fontFamily:  'Arial, sans-serif'}}>
    <h1>React Phase 1 - Demos</h1>
    <section> <Greeting/> </section>
    <section> <WelcomeFunction/> </section>
      <section>
        <Card title="My Card" image="https://images.pexels.com/photos/2526097/pexels-photo-2526097.jpeg">This is a card using props and children.</Card>
      </section>
    <section><Counter/></section>
    <section><ControlledForm /></section>
    <section><ToggleGreeting /></section>
    <section><Todolist /></section>
    <section> 
      <Greeting2 name="Ankit" />
      <Greeting2 name="Nirbhay" />
      <Greeting2 name="React Learner" />
    </section>
    <section>
      <UserCard name="Ankit Kumar" age={22}  city="Patna"/>
      <UserCard name="Nirbhay Kumar" age={22}  city="Delhi"/>
    </section>
    <section><Profile/></section>
    <section><TodoList1/></section>
    <section><StudentList/></section>
    <section><Timer/></section>
    <section><Timer2/></section>
    <section><Users/></section>


{/* Provide the Context to the tree */}
    <UserContext.Provider value={user}>
      <h1>Main App</h1>
      <Profil />
    </UserContext.Provider>
    </div>
   
  );
}
// Child Component
function Profil() {
  return (
    <div>
      <h2>Profile Component</h2>
      <User />
    </div>
  );
}

// Grandchild Component
function User() {
  // 3️⃣ Consume the Context
  const currentUser = useContext(UserContext);
  return <h3>Hello {currentUser}, welcome back!</h3>;
}

export default App
