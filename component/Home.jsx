import { useState } from "react"

export default function Home(){
    const [count,setCount]=useState(0)
    return(<>
    <div>
        <h1>this is home page</h1>
        <h2>{count}</h2>
        <button onClick={()=>setCount(prev=>prev+1)}>Add</button>
    </div>
        </>)
}