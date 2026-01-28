import { useState } from "react";
const newArr = []

function TimeButton() {
    const [count, setCount] = useState(0)
    const handleClick = () => {
        setTimeout(() => {
            setCount(count + 1)
            newArr.push(`new item: ${count + 1}`)
            console.log(newArr)
        }, 300)
    }
    return (
        <>
            <button onClick={handleClick}>Push me</button>
            <p>{count}</p>
        </>
    )
}
export default TimeButton