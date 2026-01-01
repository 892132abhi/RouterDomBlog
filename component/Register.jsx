import { useState } from "react"
import axios from 'axios'
import { useNavigate } from "react-router-dom"
export default function Register(){
    const navigate= useNavigate()
    const [form,setForm]=useState({
        name:"",
        email:"",
        password:""
    })
    const Submit=async(e)=>{
        e.preventDefault();
        try{
           const res =  await axios.get(`http://localhost:3000/users?email=${form.email}`)
           if(res.data.length>0) {
                        alert("alredy exist")
            return
           }
        else{
            await axios .post("http://localhost:3000/users",{
                name:form.name,
                email:form.email,
                password:form.password
            })
            navigate("/login")
        }   
        }
         catch(err){
           console.log("error",err)
         }
         
    }
    return(<>
    <div>
        <form onSubmit={Submit}>
        <input type="text" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} required/>
        <input type="email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} required/>
        <input type="password" value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} required/>
        <button type="submit">Register</button>
        </form>
    </div>
    
        </>)
}