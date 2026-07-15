import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

let baseUrl = import.meta.env.VITE_BASE_URL;

function Login(){
    let navigate= useNavigate();

    //To handle change, useState hook is used where there are 2 data: primary value:holds the value and secondary value:sets the value and the values will come in object format
    let[loginData, setLoginData]= useState({})
    let[error, setError]= useState({})

    //function
    let handleChange =(e)=>{
        let{name, value} =e.target;
        //spread operator is used to add data in the same object in key-value pair
        setLoginData({...loginData, [name]:value}); 
    };
    
    let handleValidate=(loginData)=>{
        let formError={};
        if(!loginData.email){
            formError.email="email is Required";
        }
        if(!loginData.password){
            formError.password="password is required";
        }
        if(!loginData.confirmpassword){
            formError.confirmpassword="Confirm the password";
        }
        else{
            axios.post(`${baseUrl}/login`, loginData)
            .then((res) =>{
                let {success, message, token, email, role} = res.data;
                if(role === "employee"){
                    alert(message)
                     localStorage.setItem("auth_token", token)
                     navigate("/employee/panel", { state: email });
                }
                else{
                alert(message);
                localStorage.setItem("auth_token", token)
                navigate("/panel");
                }
            }).catch((err)=>{
                let{success, message} = err.response.data;
                if(success === false){
                    alert(message)
                }
                console.log(err.response.data);
        })
        console.log("Api Data", loginData);
        }        
        setError(formError);
    };
    
    
    let handleClick=()=>{
        handleValidate(loginData); 
    };

    console.log(error.email)
    console.log(error.password)
    console.log(error.confirmpassword)
    
    return(
        <>
        <div class="grid grid-cols-3 gap-4">
            <div class="..."></div>
            <div class="...">
                <div className="card w-100 h-150 border-4 border-red-200 m-auto bg-yellow-50 rounded-md shadow-xl/20 "> 
                <h1 className="card-header text-center font-bold text-2xl">Login🍿</h1>
                <div className="card-body w-80 h-100 m-auto mt-8 ">
                    <div className="mb-4">
                        <div>
                            <label className="font-bold text-base">Email</label>
                        </div>
                        <input className="w-full border border-black-500  h-8 rounded-md" type="email" onChange={handleChange} name="email"/>
                    </div>
                    <div className="mb-4"> 
                        <div>                   
                            <label className="font-bold text-base">Password</label>
                        </div>
                        <input className="w-full border border-black-500  h-8 rounded-md" type="password" onChange={handleChange} name="password"/>
                    </div>
                    <div className="mb-4"> 
                        <div>                   
                            <label className="font-bold text-base">Confirm Password</label>
                        </div>
                        <input className="w-full border border-black-500  h-8 rounded-md" type="password" onChange={handleChange} name="confirmpassword"/>
                    </div>
                    <div className="w-full text-center">
                    <button class="bg-red-200 rounded shadow-2xl font-semibold border-2 text-center w-full " onClick={handleClick}>Submit</button>
                    </div>
                    <Link to = "/signup">Don't have an Account❓</Link>
                </div>
                </div>
            </div>
            <div class="..."></div>
        </div> 
        </>
    )
};
export default Login;