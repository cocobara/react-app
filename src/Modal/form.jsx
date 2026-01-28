import { useId, useState } from "react";

function NameForm() {
    const id = useId()
    const [name, setName] = useState('')
    const [password, setPasword] = useState('')
    const [message, setMessage] = useState('')

    const enterHandler = (e) => {
        e.preventDefault()
        password && name !== '' ?
            setMessage(`Welcome ${name}`)
            : setMessage('Пожалуйста, заполните все поля.')

    }

    return (
        <form>
            <label htmlFor={id}>Name</label>
            <input
                id={id}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <input
                type="password"
                value={password}
                onChange={(e) => setPasword(e.target.value)}
            />
            <button onClick={enterHandler}>Войти</button>


            <p>{message}</p>
        </form>
    )
}

export default NameForm
