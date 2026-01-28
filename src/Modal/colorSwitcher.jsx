import { useState } from "react";
import './color.css'
function ColorSwitcher() {
    const [isDark, setIsDark] = useState(false)
    const onClickHandler = () => {
        setIsDark((value) => {
            return !isDark
        })
    }
    return (
        <>
            <div className={isDark ? 'dark' : 'light'}>
                <button onClick={onClickHandler}>Change the Theme</button>
            </div>
        </>
    )
}
export default ColorSwitcher