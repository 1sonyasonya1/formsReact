import { useId, useState } from 'react';

export default function RegistrationForm() {
    const nameId = useId();
    const emailId = useId();
    const passwordId = useId();
    const ageId = useId();
    const cityId = useId();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [age, setAge] = useState('');
    const [city, setCity] = useState('');

    function logData(e) {
        e.preventDefault();
        console.log({
            name,
            email,
            password,
            age,
            city,
        });

        setName("");
        setEmail("");
        setPassword("");
        setAge("");
        setCity("");

    }

    return (
        <form onSubmit={logData}>

            <label htmlFor={nameId}>Name</label>
            <input
                id={nameId}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)} />

            <label htmlFor={emailId} >Email</label>
            <input
                id={emailId}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)} />

            <label htmlFor={passwordId}>Password</label>
            <input
                id={passwordId}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)} />

            <label htmlFor={ageId} > Age</label>
            <input
                id={ageId}
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)} />

            <label htmlFor={cityId}>City</label>
            <input
                id={cityId}
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)} />

            <button type='submit'>Send</button>
        </form>
    )

} 