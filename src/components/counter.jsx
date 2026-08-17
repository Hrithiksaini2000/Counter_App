import { useState } from "react"

export const Counter = () => {

    const [count, setCount] = useState(0)

    // Increment Logic
    const increment = ()=>{
        setCount(count + 1)
    }

    // Decrement Logic
    const decrement = () =>{
        if(count>0){
            setCount(count - 1)
        }
    }

    // Reset Logic
    const reset = () =>{
        setCount(0)
    }

    return (
        <div>
            <div>
                <h1>Counter App</h1>
            </div>
            <div>
                {count} 
            </div>
            <div className="btn_css">
                <button className="increment_btn" onClick={increment}>Increment</button>
                <button className="decrement_btn" onClick={decrement}>Decrement</button>
            </div>
            <div>
                <button className="reset_btn" onClick={reset}>Reset</button>
            </div>
        </div>
    )
}