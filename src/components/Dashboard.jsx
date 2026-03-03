import React from 'react'
import DonutChart from './DonutChart';
import DataTable from './DataTable';
import Filters from './Filters';

export const data = [
    {id: 1,name:"Shiksha",category:"Sales", amount: 400},
    {id: 2,name:"Reeta",category:"Marketing", amount: 300},
    {id: 3,name:"Neelam",category:"Sales", amount: 1200},
    {id: 4,name:"Deepa",category:"Development", amount: 200},
    {id: 5,name:"Sikha",category:"Marketing", amount: 800}
]

const Dashboard = () => {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      <Filters />

      <div className="flex gap-10">
         <DonutChart data={data} /> 
        <div className="flex-1">
          <DataTable data={data} />
        </div>
      </div>
    </div>
  )
}

export default Dashboard