import Link from "next/link";
import Dark from "./dark";
import { Search, House,Logs,LogIn,ShoppingCart,BellRing,Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";


export default function Header() {
    return (
        <nav className="flex justify-between items-center  ">
            <div className=" w-full flex justify-between items-center p-2 ">
                <div className="  w-full flex justify-between items-center ">
                    <div className=" cursor-pointer flex text-xs font-semibold items-center gap-4 "    >
                        <img src="/logo.png" alt="Shop Logo" width={60} height={60} />
                        <House/>
                        <Logs/>
                        <BellRing/>
                    </div>
                    <div className="flex gap-10  text-red-600 font-semibold text-xl">
                        <Link href="/women" className="hidden lg:inline">WOMEN</Link>
                        <Link href="/men" className="hidden lg:inline">MEN</Link>
                        <Link href="/kids" className="hidden lg:inline">KIDS</Link>
                        <Link href="/kids" className="hidden lg:inline">best sellers</Link>

                    </div>
                    <div className="flex items-center justify-between gap-4">
                        <div className="hidden lg:flex">
                          
                        <Input  type="text" placeholder="Search products , brands .." className=" border rounded px-2 py-1 w-50 " />
                          <Button variant="ghost" size="icon">
      <Search className="h-5 w-5" />
    </Button>
                        </div>
                               <ShoppingCart/>

                        <LogIn/>
                        <Settings/>
                        <Dark />

                    </div>
                </div>


            </div>

        </nav>



    );
}  