import {useState} from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    const increase = () => {
        setCount(count + 1);
    }

    const decrease = () => {
        setCount(count - 1);
    }

    const reset = () => {
        setCount(0);
    }

    return(
        <div style={{textAlign: 'center', marginTop: '50px'}}>
            <h2 style={{color: count > 0 ? 'green' : count < 0 ? 'red' : 'black', fontSize: '40px'}}>Counter: {count}</h2>
            <div style={{marginTop: '20px'}}>
                <button onClick={increase}>Increase</button>
                <button onClick={decrease}>Decrease</button>
                <button onClick={reset}>Reset</button>
            </div>
        </div>
    )
}

export default Counter;