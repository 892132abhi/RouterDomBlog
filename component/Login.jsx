import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Login(){
    const navigate=useNavigate()
    const [form,setForm]=useState({
        email:"",
        password:""
    })
    const Submit=async(e)=>{
        e.preventDefault(e)
        const res = await axios.get(`http://localhost:3000/users?email=${form.email}`)
        if(res.data.length>0){
            const user = res.data[0]
            if(form.email===user.email){
                if(form.password.length>0){
                    localStorage.setItem("login",form.email)
                    navigate("/")
                }
                
            }
            
      
        }else{
              alert("email not exist")
            navigate("/register")
        }
    }
    return(<>
    
        <div>
            <form onSubmit={Submit}>
        <input type="email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/>
            <input type="password" value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})}/>
            <button>Login</button>
            </form>
        </div>
        </>)
}