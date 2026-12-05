let state = [];
let currIndex = 0;

function Component() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("Abhishek");

    console.log(name, count);

    return {
        changeName: (newName) => setName(newName),
        changeCount: (newCount) => setCount(newCount)
    }
}

function reRender() {
    currIndex = 0;
    Component();
}

function useState(initialValue) {

    let index = currIndex++;

    if(!state?.[index]) {
        state[index] = initialValue;
    }
    
    function setState(newValue) {
        state[index] = newValue;
        reRender();
    }
   

    return [state[index], setState];
}

const instance = Component();
instance.changeName("Anmol");
instance.changeCount(3);