import Dashboard from "./components/Dashboard";
import { FilterProvider } from "./context/FilterContext";
import './App.css'

function App() {
  return (
   <FilterProvider>
     <Dashboard/>
   </FilterProvider>
  );
}

export default App
