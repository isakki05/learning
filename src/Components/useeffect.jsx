


import { useEffect, useState } from "react"

export function Useeffect(){
   
    const menus = ["Dashboard","Employees","Reports","Settings"]
    const [selectedMenu,setSelectedMenu]=useState("Dashboard")
 useEffect(()=>{
      document.title=selectedMenu
    },[selectedMenu])
    return (
        <>
        <div className="p-3">
              <div className="flex gap-2">  {
            menus.map((item)=>{
                return(
                    <>
                   
                        <button onClick={()=>setSelectedMenu(item)} className={`${item===selectedMenu?"bg-blue-600":""} px-4 py-2 border border-[1px] border-black rounded-[4px]`}>{item}</button>
                 
                    
                    </>
                   
                )
            })
        }</div>
      
        <main>
            {selectedMenu}
        </main>
        </div>
        </>
    )

}