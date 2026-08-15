export const Counter = () => {
    return (
        <div>
            <div>
                <h1>Counter App</h1>
            </div>
            <div>
                0 
            </div>
            <div className="btn_css">
                <button className="increment_btn">Increment</button>
                <button className="decrement_btn">Decrement</button>
            </div>
            <div>
                <button className="reset_btn">Reset</button>
            </div>
        </div>
    )
}