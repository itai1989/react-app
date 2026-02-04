
export default function Card({obj,myCart,setMyCart}){
    function addToCart(){
        let pr = myCart.find(p=>p.id == obj.id);
        if(pr){
            let newCart = myCart.map(p=>p.id == obj.id ? { ...p, quantity: p.quantity + 1 }:p)
            setMyCart(newCart);
        }else{
            setMyCart([...myCart,{...obj,quantity:1}])
        }
    }
    return(
        <div className="card">
            <div>{obj.id}</div>
            <img className="img" src={require(`../images/${obj.image}`)} alt={obj.name}/>
            <div>{obj.name}</div>
            <div>{obj.price} ₪</div>
            <button onClick={addToCart}>הוסף לסל</button>
        </div>
    )
}