const API=process.env.NEXT_PUBLIC_API_URL;

export async function getTableData(){
 const token=document.cookie.split("; ").find(c=>c.startsWith("token="))?.split("=")[1];
 const res=await fetch(`${API}/employees`,{
  headers:{Authorization:`Bearer ${token}`}
 });
 return res.json();
}

export async function queryApi(query:string){
 const token=document.cookie.split("; ").find(c=>c.startsWith("token="))?.split("=")[1];
 const res=await fetch(`${API}/query`,{
  method:"POST",
  headers:{
   "Content-Type":"application/json",
   Authorization:`Bearer ${token}`
  },
  body:JSON.stringify({query})
 });
 return res.json();
}
