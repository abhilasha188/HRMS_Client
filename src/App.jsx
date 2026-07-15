import { lazy, Suspense } from "react";

let Login = lazy(() => import("./Component/LoginPage/Login"));
let Signup = lazy(() => import("./Component/SignupPage/Signup"))
let Panel = lazy(() => import ("./Component/Admin/Panel"))

import Dashboard from "./Component/Admin/Dashboard";
import Employees from "./Component/Admin/Pages/Employees";
import Attendance from "./Component/Admin/Pages/Attendance";
import LeaveRequests from "./Component/Admin/Pages/LeaveRequests";
import Payroll from "./Component/Admin/Pages/Payroll";
import Performance from "./Component/Admin/Pages/Performance";
import Reports from "./Component/Admin/Pages/Reports";
import Settings from "./Component/Admin/Pages/Settings";
import RequireAuth from "./Component/RequireAuth";
import EmployeePanel from "./Component/EmployeePanel/EmployeePanel";
import EmployeeDashboard from "./Component/EmployeePanel/EmployeeDashboard";
import Myattendance from "./Component/EmployeePanel/Pages/Myattendance";
import Myprofile from "./Component/EmployeePanel/Pages/Myprofile";
import Payslips from "./Component/EmployeePanel/Pages/Payslips";
import Requests from "./Component/EmployeePanel/Pages/Requests";
import MySettings from "./Component/EmployeePanel/Pages/MySettings";


import {BrowserRouter, Routes, Route} from "react-router-dom";

function App() {
  return(
    <>
    <Suspense
  fallback={
    <div className="flex flex-col items-center justify-center h-screen">
      <div className="w-14 h-14 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-lg font-semibold text-sky-600">Loading...</p>
    </div>
  }
>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />}> </Route>
      <Route path="/login" element={<Login />}> </Route>
      <Route path="/signup" element={<Signup  />}> </Route>
      <Route path="/panel" element={<RequireAuth> <Panel/></RequireAuth>}>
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
      <Route path="/employee/panel" element={<EmployeePanel />}>
             <Route index element={<EmployeeDashboard />} />
             <Route path="dashboard" element={<EmployeeDashboard />} />
             <Route path="myattendance" element={<Myattendance />} />
            <Route path="myprofile" element={<Myprofile />} />
            <Route path="payslips" element={<Payslips />} />
            <Route path="requests" element={<Requests/>} />
            <Route path="mysettings" element={<MySettings />} />
      </Route>
    </Routes>

    </BrowserRouter>
    </Suspense>
    </>
  )
}
  export default App;