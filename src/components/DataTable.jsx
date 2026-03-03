import React from 'react'
import { useFilter } from "../context/FilterContext";

const DataTable = ({ data }) => {
  const { search, category } = useFilter();
const filteredData = data.filter((item) =>
  item.name.toLowerCase().includes(search.toLowerCase()) &&
  (!category || item.category === category)
);

  return (
    <table className="w-full border text-center">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-2">Name</th>
          <th className="p-2">Category</th>
          <th className="p-2">Amount</th>
        </tr>
      </thead>
      <tbody>
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <tr key={item.id} className="border-t">
              <td className="p-2">{item.name}</td>
              <td className="p-2">{item.category}</td>
              <td className="p-2">{item.amount}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="3" className="p-4">
              No Data Found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default DataTable;