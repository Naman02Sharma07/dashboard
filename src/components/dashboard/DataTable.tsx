"use client";
import {useEffect,useState} from "react";
import {getTableData} from "@/lib/api";
export default function DataTable(){
 const [rows,setRows]=useState<any[]>([]);
 useEffect(()=>{getTableData().then(setRows).catch(console.error)},[]);
 return <table className="w-full bg-white"><thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Salary</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.id}</td><td>{r.name}</td><td>{r.department}</td><td>{r.salary}</td></tr>)}</tbody></table>;
}
