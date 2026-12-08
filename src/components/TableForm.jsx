import users from "../data/users.js";
const Table = () => {
  return (
    <>
    <div className="flex justify-between bg-blue-300 p-2 ">
        <div>
            <h1 className="text-xl font-bold"> ALL Users</h1>
            <p>Registered Users Records</p>
               </div>


<div className="bg-black text-white rounded-2xl p-2">             
            <h1 className="text-lg font-semibold">+Add User</h1>
        </div>
    </div>

    <div className="p-2 bg-amber-100">
        <h3>USER RECORDS TABLE</h3>
        <p> The Table Should Contain all right fields and action buttons
        </p>
    </div>
    <div className="bg-blue-50 p-1">
    <table className="w-full text-left ">
        <thead className=" border-1 bg-blue-200 font-bold">
            <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Phone</th>
        <th>Gender</th>
        <th>City</th>
        <th>Status</th>
        <th>CreatedAt</th>
        <th>Action</th>
        </tr>
        </thead>
        <tbody >
            {users.map((u)=>(
            <tr key={u.id}>
            <td className="p-2 font-bold">{u.id}</td>
            <td >{u.name}</td>
            <td>{u.email}</td>
            <td>{u.phone}</td>
            <td>{u.Gender}</td>
            <td>{u.city}</td>
            <td>{u.status}</td>
            <td>{u.CreatedAt}</td>
            <td>{u.Active}</td>
            </tr>
            ))}:
        </tbody>
         </table>
    </div>
    </>

        )
        };

export default Table;