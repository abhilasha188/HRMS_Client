import Login from "./Component/LoginPage/Login";
import Signup from "./Component/SignupPage/Signup";
import Panel from "./Component/Admin/Panel";
import Dashboard from "./Component/Admin/Dashboard";
import Employees from "./Component/Admin/Pages/Employees";
import Attendance from "./Component/Admin/Pages/Attendance";
import LeaveRequests from "./Component/Admin/Pages/LeaveRequests";
import Payroll from "./Component/Admin/Pages/Payroll";
import Performance from "./Component/Admin/Pages/Performance";
import Reports from "./Component/Admin/Pages/Reports";
import Settings from "./Component/Admin/Pages/Settings";

import {BrowserRouter, Routes, Route} from "react-router-dom";

function App() {
  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login />}> </Route>
      <Route path="/signup" element={<Signup  />}> </Route>
      <Route path="/panel" element={<Panel />}>
        <Route index="dashboard" element={<Dashboard/>}/>
        <Route path="dashboard" element={<Dashboard/>}/>
        <Route path="employees" element={<Employees/>}/>
        <Route path="attendance" element={<Attendance/>}/>
        <Route path="leave/request" element={<LeaveRequests/>}/>
        <Route path="payroll" element={<Payroll/>}/>
        <Route path="performance" element={<Performance/>}/>
        <Route path="reports" element={<Reports/>}/>
        <Route path="settings" element={<Settings/>}/>

      </Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}
  export default App;