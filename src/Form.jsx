function handleSubmit(event){
    event.preventDefault();
    console.dir(event.preventDefault);
    console.log('form was submitted');
};

export default function Form(){
    return (
        <form onSubmit={handleSubmit}>
            <input placeholder="write something"/>
            <button>Submit</button>
        </form>
    )
}
