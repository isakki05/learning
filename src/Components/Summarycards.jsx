export default function Summarycard({name,icon:Icon,value}){
return(
    <>
    <div className="px-6 py-4 border rounded">
        <div className="flex justify-between  items-center w-full">
          <div>{name}</div>
         <div><Icon size={16}/></div>
        </div>
        <div className="my-2">{value}</div>
    </div>
    </>
)
}