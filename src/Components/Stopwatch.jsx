import { useState,useEffect } from "react";

export default function Stopwatch(){
    const [second,setSeconds]=useState(0)
    const [isRunning,setIsRunning]=useState(false)
    useEffect(()=>{
    if(isRunning){
      const timer=  setInterval(()=>{
      setSeconds((prev)=>prev+1)
     },1000)
     return ()=>{
        clearInterval(timer)
    }
    }
    
    },[isRunning])






    return(
        <>
        <div className="text-xl text-bold">{second}</div>

        <div className="flex gap-3">
            <button className="rounded=lg px-4 py-2" onClick={()=>setIsRunning(true)}>Start</button>
             <button className="rounded=lg px-4 py-2" onClick={()=>setIsRunning(false)}>Stop</button>
              <button className="rounded=lg px-4 py-2" onClick={()=>{setIsRunning(false),setSeconds(0)}}>restart</button>
        </div>
        </>
    )
}