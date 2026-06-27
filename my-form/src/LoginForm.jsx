import { useId, useState } from "react";

export default function LoginForm() {
    const passId = useId();
    const logId = useId();

    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        if (!login.trim() || !password.trim()) {
            setMessage('Please fill in all the fields');
        } else {
            setMessage(`Welcome, ${login}`);
        }
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor={logId}>Login</label>
                <input
                    type="text"
                    value={login}
                    id={logId}
                    onChange={(e) => setLogin(e.target.value)} />

                <label htmlFor={passId}>Password</label>
                <input
                    type="password"
                    value={password}
                    id={passId}
                    onChange={(e) => setPassword(e.target.value)} />
                <button type="submit">Send</button>
            </form>
            {message && <p>{message}</p>}
        </>
    )

}
