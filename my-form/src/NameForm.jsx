import { useId, useState } from "react";

export default function NameForm() {
    const id = useId();
    const [name, setName] = useState('');

    function handleSubmit(e) {
        if (!name.trim()) return;
        e.preventDefault();
        console.log(`Hello, ${name}`)
        setName('');
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor={id}>Name</label>
                <input type="text" value={name} id={id} onChange={(e) => setName(e.target.value)} />
                <button type="submit">Send</button>
            </form>
            <p>Hello, {name}</p>
        </>
    )
}