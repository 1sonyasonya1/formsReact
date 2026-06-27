
import { useId, useState } from 'react';

export default function Posts() {
    const id = useId();
    const [status, setStatus] = useState('');
    const [text, setText] = useState('');

    function saveAsDraft() {
        setStatus('draft');
    }

    function handlerPublish() {
        setStatus('publishing')
        setTimeout(() => {
            if (Math.random() < 0.3) {
                setStatus('error')
            } else {
                setStatus('published')
            }
        }, 1500)
    }

    function handlerReset() {
        setStatus('');
        setText('');
    }

    return (
        <><form action="">
            <label htmlFor={id}></label>
            <textarea
                value={text}
                id={id}
                placeholder='Enter post text...'
                onChange={(e) => setText(e.target.value)}
                readOnly={status === 'published'}>
            </textarea>
            <button type='button' onClick={saveAsDraft} disabled={status === 'published'}>Save as draft</button>
            <button type='button' onClick={handlerPublish} disabled={status === 'published'}>Publish</button>
            <button type='button' onClick={handlerReset}>Reset</button>
        </form>
            {status === 'publishing' && <p>Publishing...</p>}
            {status === 'draft' && <p>Saved as draft</p>}
            {status === 'published' && <p>Post published!</p>}
            {status === 'error' && <p>Publishing Error</p>}
        </>
    )
}