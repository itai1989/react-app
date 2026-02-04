import { useState } from 'react';
import { Form, redirect } from 'react-router-dom';

export async function add({request,products,setProducts}){
    let data = await request.formData();
    let obj = {
        id:data.get("id"),
        name:data.get("name"),
        image:data.get("image"),
        price:data.get("price")
    }
    setProducts([...products,obj]);
    return redirect('/');
}

export default function AddProduct({ products }) {
    let [newProduct, setNewProduct] = useState({});

    return(
        <div className='adminOutlet'>
            <Form method='post'>
                <input name='id' type="hidden" value={products.length + 1} />
                <label htmlFor="name"> תיאור מוצר : </label>
                <input required name='name' value={newProduct.name} onChange={(e) => { setNewProduct({ ...newProduct, name: e.target.value }) }} />
                <br />
                <label htmlFor="image"> תמונה : </label>
                <input required name='image' value={newProduct.image} onChange={(e) => { setNewProduct({ ...newProduct, image: e.target.value }) }} />
                <br />
                <label htmlFor="price"> מחיר : </label>
                <input required name='price' value={newProduct.price} onChange={(e) => { setNewProduct({ ...newProduct, price: e.target.value }) }} />
                <br />
                <button>הוסף</button>
            </Form>
        </div>

    )
}