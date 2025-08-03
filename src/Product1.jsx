import './Product1.css'
import Price from './Price'

export default function Product1({title, idx}) {
    let oldPrices = ['12,495', '11,900', '1599', '599'];
    let newPrices = ['8,999', '9,199', '899', '278'];
    let description = [['8000 DPI', '5 Programmable Buttons'], ['Intuitive Surface', 'Designed for Ipad Pro'], ['Designed for Ipad Pro', 'Intuitive Surface'], ['Wireless', 'Optical Orientation']];
    return (
        <div className="Product1">
            <h4>{title}</h4>
            <p>{description[idx][0]}</p>
            <p>{description[idx][1]}</p>
            <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]}/>
        </div>
    )
}