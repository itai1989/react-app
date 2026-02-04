import { Link } from "react-router-dom";

export default function Cart({myCart,setMyCart}){
    let total = 0;
    for(let p of myCart){
        total += p.price*p.quantity;
    }


    function deleteFromCart(id){
        let newCart = myCart.map(p=>p.id ==id ? {...p,quantity:p.quantity -1}:p).filter(p=>p.quantity>0);
        setMyCart(newCart);
    }
    return(
        <div className="cart">
            <h1>עגלת הקניות</h1>
            <table border={1}>
                <thead>
                    <tr>
                        <th>שם המוצר</th>
                        <th>תמונת המוצר</th>
                        <th>מחיר ליחידה</th>
                        <th>כמות</th>
                        <th>סה"כ</th>
                        <th>מחיקה</th>
                    </tr>
                </thead>
                <tbody>
                    {myCart.map(p=>{
                        return <tr key={p.id}>
                            <td>{p.name}</td>
                            <td><img className="imgCart" src={require(`../images/${p.image}`)} alt={p.name} /></td>
                            <td>₪ {p.price}</td>
                            <td>{p.quantity}</td>
                            <td>₪ {p.quantity*p.price}</td>
                            <td><button onClick={()=>{deleteFromCart(p.id)}}>מחק</button></td>
                        </tr>
                    })}
                </tbody>
            </table>
            <div>סה"כ {total} ₪</div>
            <Link to={'/payment'}>לתשלום</Link>
        </div>
    )
}