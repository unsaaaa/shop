import { Facebook,Instagram, Twitter } from "lucide-react";

export  default  function heroSection (){
return (
    <section className="relative w-full h-full">
{/* social media */}
<div>
        <img className="object-cover"  src="/hero.jpg"  />
<a className="absolute top-1 right-2 z-10 p-2 bg-red-500 rounded-full cursor-pointerr hover:bg-red-900 ">    
<Facebook/>
</a>
<a className="absolute top-1 right-13 z-10 p-2 bg-red-500 rounded-full cursor-pointer hover:bg-red-900 ">
<Instagram/>
</a>
<a className="absolute top-1 right-24 z-10 p-2 bg-red-500 rounded-full cursor-pointer hover:bg-red-900 ">
<Twitter/>
</a>
</div>
{/* categories*/}
<div>
    <h2 className="absolute top-20 left-42 z-10 p-4 text-4xl font-bold bg-amber-50 rounded-full cursor-pointer hover:bg-black hover:text-white">WOMEN</h2>
    <h2 className="absolute top-75 left-50 z-10 p-4 text-4xl font-bold bg-amber-50 rounded-full cursor-pointer hover:bg-black hover:text-white">KIDS</h2>

    <h2 className="absolute top-125 left-50 z-10 p-4 text-4xl font-bold bg-amber-50 rounded-full cursor-pointer hover:bg-black hover:text-white">MEN</h2>

</div>

    </section>
)



}