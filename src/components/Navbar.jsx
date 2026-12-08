import { Users } from "lucide-react";
const Navbar = () => {
  return (
    <>
    <div className="bg-gray-950 flex p-3 justify-between items-center font-bold">
        <div className="flex items-center gap-3">

         <Users size={40} className="text-white bg-green-700 p-1 rounded-lg " />

        <div className="text-white">
            <h1 >
                UserHub

            </h1>

            <p>
                
                Management Dashboard

            </p>
            
         </div>
         </div>
  
            <div className="text-white flex" >
                <button className="bg-green-600  text-white font-bold py-2 px-4 rounded-2xl">
                    Admin Panel
                </button>
            </div>
            
             </div>
             <div className="p-2">
                <h1 className="text-xl font-bold ">Dashboard Overview</h1>
                <p>Manage and monitor all registered users </p>
             </div>
             </>
              
            
        
    

        
  )}
  export default Navbar;