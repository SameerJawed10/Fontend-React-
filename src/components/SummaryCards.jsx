import React from 'react';
import { Users ,UserCheck,UserRoundX} from "lucide-react";
const SummaryCards = () => {
return (
  <div className=" grid grid-cols-2 gap-4 p-2 bg-amber-100" >

    {/* Card 1 */}
    <div className="p-3 bg-gray-300 rounded-2xl text-black h-60 shadow-2xl">
        <div className="flex justify-between items-center font-bold">
      <Users size={25} />
      <h3>User</h3>
          </div>
      <div>
      <h1 className="text-xl font-bold item-center">120</h1>
      <p>Total Users</p>
       </div>
       </div>

   

    {/* Card 2 */}
    <div className="p-3 bg-gray-300 rounded-2xl text-black h-60 shadow-2xl">
    <div className="flex justify-between items-center font-bold">
      <UserCheck size={25} />
      <h3>Active</h3>
      </div>
      <div>
      <h1 className="text-xl font-bold">85</h1>
      <p>Active Users</p>
    </div>
    </div>

    {/* Card 3 */}
    <div className="p-3 bg-gray-300 rounded-2xl text-black h-60 shadow-2xl">
        <div className="flex justify-between items-center font-bold">
      <UserRoundX size={25} />
      <h3>Inactive</h3>
          </div>
      <div>
      <h1 className="text-xl font-bold">35</h1>
      <p>Inactive Users</p>
    </div>
    </div>

    {/* Card 4 */}
    <div className="p-3 bg-gray-300 rounded-2xl text-black h-60 shadow-2xl">
        <div className="flex justify-between items-center font-bold">
      <Users size={25} />
      <h3>Gender</h3>
          </div>
      <div>
      <h1 className="text-xl font-bold">65 / 55</h1>
      <p>Male / Female</p>
    </div>
    </div>

  </div>
)
};
export default SummaryCards;