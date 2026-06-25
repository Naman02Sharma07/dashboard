"use client";
import {useRouter} from "next/navigation";
export default function Navbar(){
 const r=useRouter();
 return (
 <nav className="flex justify-between p-4 border-b bg-white">
  <h1 className="font-bold text-xl">Document Chat Assistant</h1>
  <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={()=>r.replace("/login")}>Logout</button>
 </nav>);
}
