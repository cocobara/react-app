import { useState } from "react";
function TextToggle() {
    const [message, setMessage] = useState('Первый текст')
    const textHandleClick = () => {
        setMessage(message === 'Первый текст'
            ? 'Второй текст'
            : 'Первый текст'
        )
    }
    return (
        <>
            <p>{message}</p>
            <button onClick={textHandleClick}>
                change the text
            </button>
        </>
    )
}

export default TextToggle