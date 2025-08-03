function hello(event) {
    console.log('hello!')
    console.log(event);
}

function bye() {
    console.log('bye!')
}

export default function Button() {
    return (
        <div>
            <button onClick={hello}>Click me!</button>
            <p onClick={bye}>This para is for event listner</p>
        </div>
    )
}