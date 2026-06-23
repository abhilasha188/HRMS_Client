import React from 'react'
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { useState } from 'react';


export default function Employees() {

  let[empData ,setEmpData]= useState({});

  let handleChange =(e)=>{
    let{ name, value } = e.target;
    setEmpData({...empData, [name]: value});    
  };

  console.log(empData);

  return (
    <>
    <Card>
    <CardHeader>
      <CardTitle>Employee Data</CardTitle>
      <CardDescription>Details of the Employees</CardDescription>
      <CardAction>    
      <Dialog>
     <div className="text-end" > 
     <DialogTrigger className= "h=10 w-50 p-4 text-white border-2 border-black-500 rounded-2xl bg-blue-600">Add Employee</DialogTrigger>
     </div>
      <DialogContent className= "h-150 scroll-smooth overflow-scroll">
        <DialogHeader>
        <DialogTitle>Employee Form</DialogTitle>
        <DialogDescription>

          <div>
            <label className="font-bold text-black">Emp Id</label>
          </div>
          <div className="mb-4">
            <input 
              className="w-full h-8 border-2 border-black"
              type="text" 
              placeholder="Enter the Employee ID"
              name="empId"
              onChange={handleChange}></input>
          </div>

          <div >
            <label className="font-bold text-black">Emp Name</label>
          </div>
          <div className="mb-4">
            <input 
              className='w-full h-8 border-2 border-black'
              type="text" placeholder="Enter the Employee Name"
              name="empName"
              onChange={handleChange}></input>
          </div>
          
          <div>
            <label className="font-bold text-black">Emp Phone no.</label>
          </div>
          <div className="mb-4">
            <input 
              className='w-full h-8 border-2 border-black'
              type="text" placeholder="Enter the Employee Phone Number"
              name="empPhone"
              onChange={handleChange}></input>
          </div>

          <div>
            <label className="font-bold text-black"> Emp Date of Birth</label>
          </div>
          <div className="mb-4">
            <input 
              className='w-full h-8 border-2 border-black'
              type="date" placeholder="Enter the Employee DOB"
              name="empDob"
              onChange={handleChange}></input>
          </div>
          
          <div>
            <label className="font-bold text-black">Emp Address</label>
          </div>
          <div className="mb-4">
            <input 
              className='w-full h-8 border-2 border-black'
              type="text" placeholder="Enter the Employee Address"
              name="empAddress"
              onChange={handleChange}></input>              
          </div>

          <div>
            <label className="font-bold text-black">Emp Joining Date</label>
          </div>
          <div className="mb-4">
            <input 
              className='w-full h-8 border-2 border-black'
              type="date" placeholder="Enter the Employee Joining Date"
              name="empJoiningDate"
              onChange={handleChange}></input>
          </div>

        <div>
            <label className="font-bold text-black">Designation</label>
          </div>
          <div className="mb-4">
            <input 
              className='w-full h-8 border-2 border-black'
              type="text" placeholder="Enter the Employee Designation"
              name="empDesignation"
              onChange={handleChange}></input>
          </div>

          <div>
            <label className="font-bold text-black">Department</label>
          </div>
          <div className="mb-4">
            <input 
              className='w-full h-8 border-2 border-black'
              type="text" placeholder="Enter the Employee Department"
              name="Department"
              onChange={handleChange}></input>
          </div>   

          <div className="mb-4 w-18" >
              <button class="bg-green-500 rounded-sm font-bold border-2 border-black text-center w-full text-white">
               Submit</button>
          </div> 

          <div className=" mb-4 w-18" >
              <button class="bg-red-500 rounded-sm font-bold border-2 border-black text-center w-full text-white">
               Close</button>
          </div>

        </DialogDescription>
        </DialogHeader>
     </DialogContent>     
    </Dialog>  
    </CardAction>
    </CardHeader>
    <CardContent>
      <table class="w-full border-separate border border-gray-400 ...">
  <thead>
    <tr>
      <th class="border border-gray-300 ...">Emp Id</th>
      <th class="border border-gray-300 ...">Emp Name</th>
      <th class="border border-gray-300 ...">Emp Phone no.</th>
      <th class="border border-gray-300 ...">Emp DOB</th>
      <th class="border border-gray-300 ...">Emp Address</th>
      <th class="border border-gray-300 ...">Emp Joining Date</th>
      <th class="border border-gray-300 ...">Emp Designation</th>
      <th class="border border-gray-300 ...">Emp Department</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="border border-gray-300 ...">{empData.empId}</td>
      <td class="border border-gray-300 ...">{empData.empName}</td>
      <td class="border border-gray-300 ...">{empData.empPhone}</td>
      <td class="border border-gray-300 ...">{empData.empDob}</td>
      <td class="border border-gray-300 ...">{empData.empAddress}</td>
      <td class="border border-gray-300 ...">{empData.empJoiningDate}</td>
      <td class="border border-gray-300 ...">{empData.empDesignation}</td>
      <td class="border border-gray-300 ...">{empData.empDepartment}</td>
    </tr>    
  </tbody>
</table>
    </CardContent>
    </Card> 
    </>
  );
}
