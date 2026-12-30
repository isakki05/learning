export default function Table({ data,click}) {
  return (
    <table className="w-full">
      <thead>
        <th>Employee</th>
        <th>Department</th>
        <th>Salary</th>
        <th>Status</th>
        <th>Action</th>
      </thead>
      <tbody>
        {data.map((item) => {
          return (
            <tr>
              <td className="text-center">{item.name}</td>
              <td className="text-center">{item.department}</td>
              <td className="text-center">{item.salary}</td>
              <td className="text-center">{item.active?<span className="text-green-400">Active</span>:<span>Inactive</span>}</td>
              <td className="text-center">{item.active?<button onClick={()=>click(item.id)} className="rounded p-4">Deactive</button>:<button onClick={()=>click(item.id)}>Active</button>}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
