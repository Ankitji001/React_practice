//Multiple Props Example
export default function UserCard({name, age, city}){
    return (
        <div>
            <h3>{name}</h3>
            <p>Age: {age}</p>
            <p>City: {city}</p>
        </div>
    );
}
