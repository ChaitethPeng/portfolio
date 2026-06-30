"use client";
import AdminLayout from "@/components/admin/AdminLayout";
import FileUpload from "@/components/admin/FileUpload";
import { useEffect, useState } from "react";
export default function Page(){
 const [form,setForm]=useState<any>({});
 useEffect(()=>{fetch('/api/profile').then(r=>r.json()).then(d=>setForm(d||{}))},[]);
 async function save(e:React.FormEvent){e.preventDefault(); await fetch('/api/profile',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)}); alert('Profile updated')}
 const fields=['name','title','email','phone','telegram','address','facebook','linkedin','github'];
 return <AdminLayout><h1 className="mb-6 text-4xl font-black">Profile & Contact</h1><form onSubmit={save} className="admin-card grid gap-4">{fields.map(f=><label key={f}><div className="label mb-1">{f}</div><input className="input" value={form[f]||''} onChange={e=>setForm({...form,[f]:e.target.value})}/></label>)}<label><div className="label mb-1">Bio</div><textarea className="input min-h-32" value={form.bio||''} onChange={e=>setForm({...form,bio:e.target.value})}/></label><label><div className="label mb-1">Profile Image</div><FileUpload folder="profile" onUploaded={(urls)=>setForm({...form,image:urls[0]})}/><input className="input mt-2" value={form.image||''} onChange={e=>setForm({...form,image:e.target.value})}/></label><button className="w-fit rounded-full bg-black px-8 py-3 font-bold text-white">Save Profile</button></form></AdminLayout>
}
