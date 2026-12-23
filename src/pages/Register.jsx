import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBasket } from 'lucide-react'
import { useStore } from '../context/StoreContext'
export default function Register() {
  const {setUser}=useStore(); const navigate=useNavigate()
  const [form,setForm]=useState({name:'',email:'',phone:'',password:''}); const [error,setError]=useState('')
  const change=e=>setForm({...form,[e.target.name]:e.target.value})
  const submit=e=>{e.preventDefault();const accounts=JSON.parse(localStorage.getItem('fc_accounts')||'[]');if(accounts.some(a=>a.email===form.email)){setError('An account with this email already exists.');return}localStorage.setItem('fc_accounts',JSON.stringify([...accounts,form]));setUser({name:form.name,email:form.email,role:'customer'});navigate('/')}
  return <main className="auth-page"><div className="auth-card"><div className="auth-icon"><ShoppingBasket size={28}/></div><span className="eyebrow">JOIN THE NEIGHBOURHOOD</span><h1>Let’s get fresh.</h1><p>Create an account to start shopping.</p><form onSubmit={submit} className="auth-form"><label>Full name<input name="name" required value={form.name} onChange={change} placeholder="Your name"/></label><label>Email address<input name="email" type="email" required value={form.email} onChange={change} placeholder="you@example.com"/></label><label>Phone number<input name="phone" pattern="[0-9]{10}" required value={form.phone} onChange={change} placeholder="10-digit mobile number"/></label><label>Password<input name="password" type="password" minLength="6" required value={form.password} onChange={change} placeholder="At least 6 characters"/></label>{error&&<p className="form-error">{error}</p>}<button className="primary-btn full-btn">Create account</button></form><p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p></div></main>
}