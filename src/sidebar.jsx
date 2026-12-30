import { useState } from "react";

export default function Sidebar(){
    const [sidebarmobile,setSidebarmobile]=useState(false)
    const [selectedmenu,setSelectedmenu]=useState(0)
    const menu=[
         "Dashboard","Employees","Reports","Settings"
    ]
    const [toggle,setToggle]=useState(true)
    return(
        <div className="flex  min-h-screen">
         
    <div className="flex min-h-screen gap-[20px]">

        <aside className={`${toggle?"w-64":"w-16"} p-3 hidden lg:block`}>
            <div className="flex items-between justify-between">
             <button onClick={()=>setToggle((prev)=>!prev)}>Toggle</button >
             <div>sidebar</div>
            </div>
            {menu.map((item,index)=>{
                return(
                    <div key={item} onClick={()=>setSelectedmenu(index)} className={`${index==selectedmenu?"active bg-blue-400 text-white":"text-black py-2"} px-4 py-6`}>
                        { toggle && <div>{item}</div>}
                    </div>
                )
            })}
        </aside>
        <aside className={`fixed top-0 left-0 h-dvh w-64
        z-50 bg-white lg:hidden
        transition-transform duration-300
        ${sidebarmobile
            ? "translate-x-0"
            : "-translate-x-full"}`}>
  {menu.map((item,index)=>{
                return(
                    <div key={item} onClick={()=>{setSelectedmenu(index),
                          setSidebarmobile(false);
                    }} className={`${index==selectedmenu?"active bg-blue-400 text-white":"text-black py-2"} px-4 py-6`}>
                       <div>{item}</div>
                    </div>
                )
            })}
        </aside>
        {sidebarmobile && (
    <div
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={() => setSidebarmobile(false)}
    />
)}

        <main className="flex-1 min-w-0">
            <button className="lg:hidden " onClick={()=>setSidebarmobile((prev)=>!prev)}>Mobile</button>
           <div>{menu[selectedmenu]}</div>
        </main>

    </div>

        </div>
    )
}