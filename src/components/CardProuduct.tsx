interface cardProduct { 
    foto:string;
    name:string;
    desc:string;
    price:string;
 }
 
 const CardProduct:React.FC<cardProduct> = ({
    foto,
    name,
    desc,
    price,
 }) => {
    return (
        <div>
            <img src={foto} alt=""/>
            <h3>{name}</h3>
            <p>{desc}</p>
            <p>{price}</p>
        </div>
    );
};
export default CardProduct;