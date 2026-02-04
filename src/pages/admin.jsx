import { useState } from "react";
import { Link, Outlet } from "react-router-dom";

export default function Admin() {
    let [id,setId] = useState('');
    return (
        <div className="adminPage">
            <div className="adminMenu">
                <Link to={'addProduct'}>הוספת מוצר</Link>
                <br />
                <label htmlFor=""></label>
                <input placeholder="ניתן להכניס קוד מוצר" value={id} onChange={(e)=>{setId(e.target.value)}} type="text" />
                <Link to={`editProduct/${id || ""}`}>עריכת מוצר</Link>
            </div>
            <Outlet/>
        </div>
    )
}