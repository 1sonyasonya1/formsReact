import { useId, useState } from 'react'

export default function ColorForm() {
    const id = useId();
    const [color, setColor] = useState('');
    const [message, setMessage] = useState('');

    function handleChange(e) {
        const value = e.target.value;
        setColor(value);
        if(value) {
            setMessage(`Your favorite color - ${value}`)
        } else {
            setMessage(``)
        }
    }

    return (
        <>
            <form>
                <label htmlFor={id}>Favorite color</label>
                <select id={id}
                    value={color}
                    onChange={handleChange}>
                    <option value="">Choose color</option>
                    <option value="red">Red</option>
                    <option value="blue">Blue</option>
                    <option value="green">Green</option>
                    <option value="yellow">Yellow</option>
                    <option value="black" >Black</option>
                </select>
            </form >
            {message && <p>{message}</p>}
        </>
    )
}