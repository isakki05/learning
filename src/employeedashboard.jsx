import { Users } from "lucide-react"
import Summarycard from "./Components/Summarycards"
import { initialEmployees } from "./data/data"
import { useEffect, useState } from "react"
import Table from "./Components/table"

export default function Employeedashboard() {
  
    const [second, setSeconds] = useState(0)
    const [data, setData] = useState(initialEmployees)
    const [department, setDepartment] = useState(()=>localStorage.getItem("department")??"All")
    const [status, setStatus] = useState(()=>localStorage.getItem("status")??"All")
    const [search, setSearch] = useState("")
    const activeemployess = data.filter((item) => item.active)
    const totalemployee = data.length
    const inactiveemployees = data.filter((item) => !item.active)
    const totalpayroll = data.reduce((acc, item) => {
        return acc + (item.salary ?? 0)
    }, 0)
      useEffect(()=>{
localStorage.setItem("department",department)
localStorage.setItem("status",status)
},[department,status])
    const [isRunning, setIsRunning] = useState(true)
    useEffect(() => {
        if (isRunning) {
            const timmer = setInterval(() => {
                setSeconds((prev) => prev + 1)
            }, 1000);
            return () => {
                clearInterval(timmer)
            }
        }

    }, [isRunning])

 const finalfilter=data.filter((item)=>item.department===department || department==="All").filter((item)=>status==="All"||item.active===(status==="Active")).filter((item)=>{
    return item.name.toLowerCase().includes(search.toLowerCase())
 })




    function handleemployee(id) {
    setData(prev => prev.map(item => {
        if (item.id === id) {
            return {
                ...item,
                active: !item.active
            }
        } else {
            return item
        }
    }))
}

useEffect(() => {
    document.title = `Employees (${finalfilter.length}) | CRM`;
}, [finalfilter.length]);


    return (
        <div className=" p-[20px]">
            <div className="flex justify-between w-full">
                <div className="flex flex-col gap-4">
                    <div>
                        Management / Employees
                    </div>
                    <div className="font-semibold text-xl">
                        Employee Dashboard
                    </div>
                    <div>
                        Manage your workforce
                    </div>

                </div>
                <div className="flex flex-col items-end gap-4">
                    <div>Session duration</div>
                    <div>{second}s</div>
                    <div className="flex justify-end items-center">{
                        isRunning ? <button className="rounded border px-4 py-2" onClick={() => setIsRunning(false)}>pause</button> : <button className="rounded border px-4 py-2" onClick={() => setIsRunning(true)}>
                            Resume
                        </button>
                    }</div>
                </div>

            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Summarycard name={"Total employees"} icon={Users} value={totalemployee} />
                <Summarycard name={"Active employees"} icon={Users} value={activeemployess.length} />
                <Summarycard name={"Inactive employees"} icon={Users} value={inactiveemployees.length} />
                <Summarycard name={"Monthly payroll"} icon={Users} value={totalpayroll} />

            </div>
            <div>
                <div>
                    <input value={search} type="text" className="px-4 py-2 border my-4 w-full" onChange={(e) => setSearch(e.target.value)} placeholder="Search Something..." />
                </div>
                <div className="flex gap-5 justify-between">
                    <div className="my-4 px-4 py-3 w-full">
                        <select value={department} name="department" className="w-full px-4 py-3 border rounded" id="department" onChange={(e) => setDepartment(e.target.value)}>
                            <option value="All">All Department</option>
                            <option value="IT">IT</option>
                            <option value="HR">HR</option>
                            <option value="Finance">Finance</option>
                        </select>
                    </div>
                    <div className="my-4 px-4 py-3 w-full">
                        <select name="active" value={status} className="w-full px-4 py-3 border rounded" id="active" onChange={(e) => setStatus(e.target.value)}>
                            <option value="All">All statusses</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>

                        </select>
                    </div>
                </div>
                <div className="flex justify-between items-center">
              <div>{`Showing ${finalfilter.length} of ${data.length} employees`}</div>
              <div>
                <button className="px-4 py-2" onClick={()=>{
                    setSearch(""),
                    setStatus("All"),
                    setDepartment("All")
                }}>Clear Filter</button>
              </div>
                </div>
                {finalfilter.length>0?<Table data={finalfilter} click={handleemployee} />:<div>No Employees Found</div>}

            </div>
        </div>
    )

}