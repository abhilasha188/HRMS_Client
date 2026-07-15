import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState, useLayoutEffect} from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import axios from "axios";
import { useEffect } from "react";

let baseUrl = import.meta.env.VITE_BASE_URL;

function Employees() {
  let [empData, setEmpData] = useState({});
  let [errors, setErrors] = useState({});
  let [openModal, setOpenModal] = useState(false);
  let [openEditModal, setOpenEditModal] = useState(false);
  let [empFormData, setEmpFormData] = useState([]);
  let [editData, setEditData] = useState(null);
  let [isDelete, setIsDelete] = useState({});

  // ---------- Create Account states ----------
  let [openCreateModal, setOpenCreateModal] = useState(false);
  let [createEmployee, setCreateEmployee] = useState(null);
  let [accountData, setAccountData] = useState({
    password: "",
    confirmPassword: "",
    role: "employee",
  });
  let [isLoading, setIsLoading] = useState(false);
  // --------------------------------------------

  let handleChange = (e) => {
    let { name, value } = e.target;
    setEmpData({ ...empData, [name]: value });
  };

  let handleValidate = (data) => {
    let validationErrors = {};

    if (!data.empEmail) {
      validationErrors.empEmail = "Email is required.";
    }
    if (!data.empID) {
      validationErrors.empID = "Employee ID is required.";
    }
    if (!data.empName) {
      validationErrors.empName = "Employee Name is required.";
    }
    if (!data.empPhone) {
      validationErrors.empPhone = "Employee Phone Number is required.";
    } else if (data.empPhone && data.empPhone.length !== 10) {
      validationErrors.empPhone = "Employee Phone Number must be of 10 numbers.";
    }
    if (!data.empDob) {
      validationErrors.empDob = "Employee Date of Birth is mandatory.";
    }
    if (!data.empDesig) {
      validationErrors.empDesig = "Employee Designation is required.";
    }
    if (!data.empSalary) {
      validationErrors.empSalary = "Please fill your current salary.";
    }
    if (!data.empJoiningDate) {
      validationErrors.empJoiningDate = "Employee Joining date is required.";
    }
    if (!data.empDept) {
      validationErrors.empDept = "Employee Department is required.";
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      axios
        .post(`${baseUrl}/post/employee`, data)
        .then((res) => {
          let { success, message } = res.data;
          if (success) {
            alert(message);
            setOpenModal(false);
            setEmpData({});
            getEmployees();
          }
        })
        .catch((err) => {
          console.log(err.response?.data || err);
          let { success, message } = err.response?.data || {};
          if (success === false && message) alert(message);
        });
    }
  };

  let handleClick = () => {
    handleValidate(empData);
  };

  let getEmployees = () => {
    axios
      .get(`${baseUrl}/get/employee`)
      .then((res) => {
        let { data } = res.data;
        setEmpFormData(data);
      })
      .catch((err) => {
        console.log(err.response?.data);
      });
  };

  useLayoutEffect(() => {
    getEmployees();
  }, []);

  let handleEditChange = (e) => {
    let { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  let handleEditClick = () => {
    if (!editData?._id) return;

    axios
      .put(`${baseUrl}/update/byid/${editData._id}`, editData)
      .then((res) => {
        let { success, message } = res.data;

        if (success) {
          alert(message);
          setOpenEditModal(false);
          getEmployees();
        }
      })
      .catch((err) => {
        console.log(err.response?.data);
      });
  };

  let handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this Employee's Data?"))
      axios
        .delete(`${baseUrl}/delete/byid/${id}`)
        .then((res) => {
          let { success, message } = res.data;

          if (success) {
            alert(message);
            getEmployees();
          }
        })
        .catch((err) => {
          console.log(err.response?.data);
        });
  };

  // ---------- Create Account functions ----------
  let createAccount = (employee) => {
    setCreateEmployee(employee);
    setOpenCreateModal(true);
  };

  let handleAccountChange = (e) => {
    let { name, value } = e.target;
    setAccountData({ ...accountData, [name]: value });
  };

  let handleCreateAccountSubmit = () => {
    // Basic validation
    if (!accountData.password) {
      alert("Password is required.");
      return;
    }
    if (accountData.password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }
    if (accountData.password !== accountData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    if (!accountData.role) {
      alert("Please select a role.");
      return;
    }

    setIsLoading(true);

    let payload = {
      username: createEmployee.empName,
      email: createEmployee.empEmail,
      password: accountData.password,
      confirmPassword: accountData.confirmPassword,
      role: accountData.role,
      employeeId: createEmployee._id
    };

    console.log("Submitting account data:", payload);

    axios
      .post(`${baseUrl}/signup`, payload)
      .then((res) => {
        setIsLoading(false);
        let { success, message } = res.data;
        if (success) {
          alert(message || "Account created successfully!");
          setOpenCreateModal(false);
          setAccountData({
            password: "",
            confirmPassword: "",
            role: "employee",
          });
          // getEmployees();
        } else {
          alert(message || "Failed to create account.");
        }
      })
      .catch((err) => {
        setIsLoading(false);
        console.error("Error response:", err.response?.data);
        
        // Check if user already exists
        if (err.response?.data?.message?.toLowerCase().includes("already exists")) {
          alert("This employee already has an account. You can login with the existing credentials.");
        } else {
          alert(err.response?.data?.message || "Error creating account. Please try again.");
        }
      });
  };
  // ----------------------------------------------------

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Employees</CardTitle>
          <CardDescription>Employee Details</CardDescription>
          <CardAction>
            <Dialog open={openModal} onOpenChange={setOpenModal}>
              <DialogTrigger className="border-2 border-blue-500 rounded-2xl p-2 bg-blue-300">
                Add Employee
              </DialogTrigger>
            </Dialog>
            <Dialog open={openModal}>
              <DialogContent className="p-6 h-150 scroll-smooth overflow-auto scrollbar-gutter-auto scrollbar-thumb-sky-200 scrollbar-track-sky-100">
                <DialogHeader>
                  <DialogTitle className="mb-4">
                    New to the organisation? Add yourself⭐
                  </DialogTitle>
                  <DialogDescription>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee ID
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        placeholder=" Enter your Employee ID"
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="empID"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.empID}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Name
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        placeholder=" Enter your Name"
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="empName"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.empName}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Email
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        placeholder=" Enter your email."
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="empEmail"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.empEmail}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Phone number
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        placeholder=" Enter your phone number."
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="empPhone"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.empPhone}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Date of Birth
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="date"
                        placeholder=" Enter your DOB"
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="empDob"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.empDob}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Designation
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        placeholder=" Enter Employee designation"
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="empDesig"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.empDesig}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Salary
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="number"
                        placeholder=" Enter your Salary."
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="empSalary"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.empSalary}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Joining Date.
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="date"
                        placeholder=" Enter Employee Joining Date"
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="empJoiningDate"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.empJoiningDate}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Department
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        placeholder=" Enter department"
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="empDept"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.empDept}</p>
                    </div>

                    <div className="flex justify-end gap-3 mt-5">
                      <button
                        className="px-5 py-2 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors"
                        onClick={() => {
                          setOpenModal(false);
                        }}
                      >
                        Close
                      </button>
                      <button
                        className="px-5 py-2 rounded-lg bg-green-500 text-white text-sm font-medium hover:bg-green-600 transition-colors"
                        onClick={handleClick}
                      >
                        Add
                      </button>
                    </div>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p>
            <table className="w-full border-collapse border border-gray-400">
              <thead>
                <tr>
                  <th className="border border-gray-300">Emp ID</th>
                  <th className="border border-gray-300">Emp Name</th>
                  <th className="border border-gray-300">Emp Email</th>
                  <th className="border border-gray-300">Emp Phone-number</th>
                  <th className="border border-gray-300">Emp DOB</th>
                  <th className="border border-gray-300">Emp Designation</th>
                  <th className="border border-gray-300">Emp Salary</th>
                  <th className="border border-gray-300">Emp Joining Date</th>
                  <th className="border border-gray-300">Emp Department</th>
                  <th className="border border-gray-300">Action</th>
                </tr>
              </thead>
              <tbody>
                {empFormData.length > 0 ? (
                  empFormData.map((item, index) => (
                    <tr key={item._id || index}>
                      <td className="border border-gray-300 p-2">
                        {item.empID}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.empName}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.empEmail}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.empPhone}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.empDob}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.empDesig}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.empSalary}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.empJoiningDate}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.empDept}
                      </td>
                      <td className="border border-gray-300 p-2">
                        <button
                          className="border-2 border-blue-400 rounded-lg p-1.5 bg-blue-300"
                          onClick={() => {
                            setEditData(item);
                            setOpenEditModal(true);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="border-2 border-green-500 rounded-lg p-1.5 bg-green-300 ml-2"
                          onClick={() => createAccount(item)}
                        >
                          Create Account
                        </button>
                        <button
                          className="border-2 border-red-500 rounded-lg p-1.5 bg-red-400 ml-2"
                          onClick={() => handleDelete(item._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="10"
                      className="border border-gray-300 p-3 text-center text-gray-500"
                    >
                      No employee data available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </p>
        </CardContent>
      </Card>

      {/* Edit Employee Record Modal */}
      <Dialog open={openEditModal} onOpenChange={setOpenEditModal}>
        <DialogContent className="p-6 h-150 scroll-smooth overflow-auto scrollbar-gutter-auto scrollbar-thumb-sky-200 scrollbar-track-sky-100">
          <DialogHeader>
            <DialogTitle className="mb-4">
              Want to change details ? Do it here☕
            </DialogTitle>
            <DialogDescription>
              <div>
                <label className="font-semibold text-black ">
                  Employee ID
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder=" Enter your Employee ID"
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="empID"
                  value={editData?.empID || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Name
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder=" Enter your Name"
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="empName"
                  value={editData?.empName || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Email
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder=" Enter your email."
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="empEmail"
                  value={editData?.empEmail || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Phone number
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder=" Enter your phone number."
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="empPhone"
                  value={editData?.empPhone || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Date of Birth
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="date"
                  placeholder=" Enter your DOB"
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="empDob"
                  value={editData?.empDob || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Designation
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder=" Enter Employee designation"
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="empDesig"
                  value={editData?.empDesig || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Salary
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="number"
                  placeholder=" Enter your Salary."
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="empSalary"
                  value={editData?.empSalary || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Joining Date.
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="date"
                  placeholder=" Enter Employee Joining Date"
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="empJoiningDate"
                  value={editData?.empJoiningDate || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Department
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder=" Enter department"
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="empDept"
                  value={editData?.empDept || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div className="flex justify-end gap-3 mt-5">
                <button
                  className="px-5 py-2 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors"
                  onClick={() => {
                    setOpenEditModal(false);
                  }}
                >
                  Close
                </button>
                <button
                  className="px-5 py-2 rounded-lg bg-green-500 text-white text-sm font-medium hover:bg-green-600 transition-colors"
                  onClick={handleEditClick}
                >
                  Update
                </button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      {/* ---------- Create Account Modal ---------- */}
      <Dialog open={openCreateModal} onOpenChange={setOpenCreateModal}>
        <DialogContent className="p-6">
          <DialogHeader>
            <DialogTitle className="mb-4">
              Create Account for {createEmployee?.empName || "Employee"}
            </DialogTitle>
            <DialogDescription>
              {/* Employee Name - read-only */}
              <div>
                <label className="font-semibold text-black">Employee Name</label>
                <div className="mb-2">
                  <input
                    type="text"
                    className="w-full h-8 border-2 border-gray-300 rounded-md mt-2 px-2 bg-gray-100 cursor-not-allowed"
                    value={createEmployee?.empName || ""}
                    disabled
                    readOnly
                  />
                </div>
              </div>
              {/* Employee Email - read-only */}
              <div>
                <label className="font-semibold text-black">Employee Email (Username)</label>
                <div className="mb-2">
                  <input
                    type="text"
                    className="w-full h-8 border-2 border-gray-300 rounded-md mt-2 px-2 bg-gray-100 cursor-not-allowed"
                    value={createEmployee?.empEmail || ""}
                    disabled
                    readOnly
                  />
                </div>
                <p className="text-sm text-gray-500 -mt-1 mb-2">This will be used as username for login</p>
              </div>
              {/* Password */}
              <div>
                <label className="font-semibold text-black">Password</label>
                <div className="mb-2">
                  <input
                    type="password"
                    placeholder="Enter password (min 6 characters)"
                    className="w-full h-8 border-2 border-black rounded-md mt-2 px-2"
                    name="password"
                    value={accountData.password}
                    onChange={handleAccountChange}
                  />
                </div>
              </div>
              {/* Confirm Password */}
              <div>
                <label className="font-semibold text-black">
                  Confirm Password
                </label>
                <div className="mb-2">
                  <input
                    type="password"
                    placeholder="Confirm password"
                    className="w-full h-8 border-2 border-black rounded-md mt-2 px-2"
                    name="confirmPassword"
                    value={accountData.confirmPassword}
                    onChange={handleAccountChange}
                  />
                </div>
              </div>
              {/* Role selection */}
              <div>
                <label className="font-semibold text-black">Role</label>
                <div className="mb-2">
                  <select
                    className="w-full h-8 border-2 border-black rounded-md mt-2 px-2"
                    name="role"
                    value={accountData.role}
                    onChange={handleAccountChange}
                  >
                    <option value="employee">Employee</option>
                    <option value="manager">Manager</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-5">
                <button
                  className="px-5 py-2 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors"
                  onClick={() => {
                    setOpenCreateModal(false);
                    setAccountData({
                      password: "",
                      confirmPassword: "",
                      role: "employee",
                    });
                  }}
                >
                  Cancel
                </button>
                <button
                  className="px-5 py-2 rounded-lg bg-purple-500 text-white text-sm font-medium hover:bg-purple-600 transition-colors"
                  onClick={handleCreateAccountSubmit}
                  disabled={isLoading}
                >
                  {isLoading ? "Creating..." : "Create Account"}
                </button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default Employees;