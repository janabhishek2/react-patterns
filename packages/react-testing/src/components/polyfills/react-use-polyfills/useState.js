let state = null;

function render() {
    Component()
}

function Component() {
    const [count, setCount] = useState(0);

    console.log(count);
    return {
        increment: () => setCount(1)
    }
}

function useState(initialValue = null) {
    if(!state) {
        state = initialValue;
    } 

    const setState = (value) => {
        state = value;
        render();
    };

    return [state, setState];
}

const counter = Component();
counter.increment();
