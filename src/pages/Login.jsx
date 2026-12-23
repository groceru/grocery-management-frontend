import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBasket } from 'lucide-react'
import { useStore } from '../context/StoreContext'
export default function Login() {
  const {setUser}=useStore(); const navigate=useNavigate()
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [error,setError]=useState('')
  const submit=e=>{e.preventDefault(); if(email==='admin@freshcart.com'&&password==='admin123'){setUser({name:'Store Admin',email,role:'admin'});navigate('/admin');return}
    const saved=JSON.parse(localStorage.getItem('fc_accounts')||'[]'); const found=saved.find(a=>a.email===email&&a.password===password)
    if(found){setUser({name:found.name,email,role:'customer'});navigate('/')}else setError('Email or password is incorrect. For a demo, register a new account first.')
  }
  return <main className="auth-page"><div className="auth-card"><div className="auth-icon"><ShoppingBasket size={28}/></div><span className="eyebrow">WELCOME BACK</span><h1>Good to see you.</h1><p>Sign in to your FreshCart account.</p><form onSubmit={submit} className="auth-form"><label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password"/></label>{error&&<p className="form-error">{error}</p>}<button className="primary-btn full-btn">Sign in</button></form><p className="auth-switch">New to FreshCart? <Link to="/register">Create an account</Link></p><div className="demo-note"><b>Admin demo</b><br/>admin@freshcart.com / admin123</div></div></main>
}