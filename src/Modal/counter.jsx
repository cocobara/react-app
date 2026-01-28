import { useState } from "react"
function Counter() {
    const [counter, setCounter] = useState(0)
    return (
        <>
            <button onClick={() => {
                setCounter(counter + 1)
            }}>
                +1
            </button>
            <button onClick={() => {
                setCounter(counter - 1)
            }}>
                -1
            </button>
            <p>{counter}</p>
        </>
    )
}

export default Counter