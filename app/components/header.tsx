import Link from "next/link";
import Dark from "./dark";

export default function Header() {
  return (
   <nav className="flex justify-between items-center  "> 
<div className=" w-full flex justify-between items-center bg-slate-600 p-2 text-slate-100 "> 
   <div className="  w-full flex justify-between items-center ">
   <div className=" cursor-pointer flex text-xs font-semibold items-center gap-4 "    >
    <img src="/logo.png" alt="Shop Logo" width={60} height={60} />
<img src="/home.png" alt="Shop home" width={25}/>  
<img src="/list.png" alt="menu" width={25}/>
</div>
<div className="flex gap-6 ">
    <Link href="/women" className="hidden lg:inline">WOMEN</Link>
<Link href="/men" className="hidden lg:inline">MEN</Link>
<Link href="/kids" className="hidden lg:inline">KIDS</Link>
<Link href="/kids" className="hidden lg:inline">best sellers</Link>

</div>
<div className="flex items-center justify-between gap-4">
<input type="text" placeholder="Search products , brands .." className=" border rounded px-2 py-1 w-50 " />
<img className=" cursor-pointer border-b-4 border-slate-100" src="/login.png" alt="login" width={25} /> 
<Dark   />

</div>
</div>
     

</div>

    </nav> 
    


);
}  