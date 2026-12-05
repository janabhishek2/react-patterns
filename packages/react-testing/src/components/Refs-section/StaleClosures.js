import React, { useEffect, useState } from 'react'

function StaleClosures() {

    const [count, setCount] = useState(0);

    useEffect(() => {
        let intervalId = setInterval(() => {
            console.log(count);
        }, 1000);

        return () => clearInterval(intervalId);
    }, [count]);

    const incrementCount = () => {
        setCount((prev) => prev+1);
    }

    return (
        <div>
            <button onClick={incrementCount}>Click me</button>
        </div>
    )
}

export default StaleClosures
