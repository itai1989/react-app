import { useState } from 'react';
import {Form, redirect, useLoaderData} from 'react-router-dom';

export async function loadObj({params,products}){
    if(!params.id)return null;
    let product = products.find(p=>p.id==params.id);
    return product;
}

export async function edit({request,products,setProducts}){
    let data = await request.formData();
    let newObj = {
        id:data.get("id"),
        name:data.get("name"),
        image:data.get("image"),
        price:data.get("price")
    }
    let newData = products.map(p=>p.id==newObj.id?newObj:p);
    setProducts(newData);
    return redirect('/');
}

export default function EditProduct({products}){
    let objToEdit = useLoaderData();
    let [newProduct,setNewProduct] = useState(objToEdit || "");

    return(
        <div className="adminOutlet">
            <Form method='post'>
                <label htmlFor="id">קוד מוצר: </label>
                <input required name='id' value={newProduct.id} onChange={(e)=>{setNewProduct(products.find(p=>p.id==e.target.value)||{id:"",name:"",image:"",price:""})}}/>
                <br />
                <label htmlFor="name">תיאור מוצר: </label>
                <input required name='name' value={newProduct.name} onChange={(e)=>{setNewProduct({...newProduct,name:e.target.value})}}/>
                <br />
                <label htmlFor="image">תמונה: </label>
                <input required  name='image' value={newProduct.image} onChange={(e)=>{setNewProduct({...newProduct,image:e.target.value})}}/>
                <br />
                <label htmlFor="price">מחיר: </label>
                <input required  name='price' value={newProduct.price} onChange={(e)=>{setNewProduct({...newProduct,price:e.target.value})}}/>
                <br />
                <button>ערוך</button>
            </Form>
        </div>
    )
}