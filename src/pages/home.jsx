import Card from "../components/card";

export default function Home({products,myCart,setMyCart}){
    let cards = products.map(p=><Card obj={p} myCart={myCart} setMyCart={setMyCart}/>)
    return(
        <div className="home">
            {cards}
        </div>
    )
}