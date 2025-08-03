import Product1 from "./Product1";

export default function ProductTab1() {
    let styles = {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center'
    }
    return (
        <div style={styles}>
            <Product1 title='Logitech MX Master 3S' idx={0}/>
            <Product1 title='Apple Pencil' idx={1}/>
            <Product1 title='Zebronics' idx={2}/>
            <Product1 title='Portronics Toad' idx={3}/>
        </div>
    )
}