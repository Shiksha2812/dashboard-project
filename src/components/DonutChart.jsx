import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { useFilter } from "../context/FilterContext";

const DonutChart = ({ data }) => {
 const { setCategory } = useFilter();  // ✅ top level only

  const groupedData = Object.values(
    data.reduce((acc, curr) => {
      if (!acc[curr.category]) {
        acc[curr.category] = { name: curr.category, value: 0 };
      }
      acc[curr.category].value += curr.amount;
      return acc;
    }, {})
  );

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b"];

  return (
    <PieChart width={300} height={300}>
      <Pie
        data={groupedData}
        dataKey="value"
        nameKey="name"
        innerRadius={70}
        outerRadius={100}
        onClick={(data) => {
          if (data?.name) {
            setCategory(data.name);
          }
        }}
      >
        {groupedData.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
    </PieChart>
  );
};

export default DonutChart;