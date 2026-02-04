import { Form } from 'react-router-dom';

export async function pay({ request }) {
    let d = await request.formData();
    let data = {
        tz: d.get('tz'),
        address: d.get("address"),
        total: d.get("total"),
        products: d.get("products")
    }
    localStorage.setItem('payment details',`תשלום בוצע בהצלחה. 
            פרטי ההזמנה:
            ת.ז: ${data.tz}
            כתובת: ${data.address}
            סה''כ לתשלום: ${data.total}
            קוד וכמות למוצר: ${data.products}`)
    alert(localStorage.getItem("payment details"))
}

export default function Payment({ myCart }) {
    let total = 0;
    for (let p of myCart) {
        total += p.price * p.quantity;
    }
    let products = myCart.map(p => `מוצר: ${p.id} - כמות: ${p.quantity}`).join(', ');
    return (
        <div className="cart">
            <h1>קופה</h1>
            <table border={1}>
                <thead>
                    <tr>
                        <th>שם המוצר</th>
                        <th>תמונת המוצר</th>
                        <th>מחיר ליחידה</th>
                        <th>כמות</th>
                        <th>סה''כ</th>
                    </tr>
                </thead>
                <tbody>
                    {myCart.map(p =>
                        <tr key={p.id}>
                            <td>{p.name}</td>
                            <td><img className="imgCart" src={require(`../images/${p.image}`)} alt={p.name} /></td>
                            <td>₪ {p.price}</td>
                            <td>{p.quantity}</td>
                            <td>₪ {p.quantity * p.price}</td>
                        </tr>
                    )}
                </tbody>
            </table>
            <div>סה''כ {total} ₪</div>
            <Form method='post'>
                <label htmlFor="address">כתובת: </label>
                <input required name='address' type="text" id='address' />
                <br />
                <label htmlFor="tz">ת.ז: </label>
                <input required name='tz' type="text" id='tz' />
                <br />
                <input name='total' type="hidden" value={total} />
                <input name='products' type="hidden" value={products} />
                <button style={{backgroundColor:"green"}}>שלם</button>
            </Form>
        </div>
    )
}