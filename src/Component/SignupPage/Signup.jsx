import { Link,useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

let baseUrl = import.meta.env.VITE_BASE_URL;

function Signup(){
    let[signupData, setSignupData]= useState({})
    let[error, setError]= useState({})
    let navigate = useNavigate()

    let handleChange =(e)=>{
        let{name, value} =e.target;
        setSignupData({...signupData, [name]:value}); 
    };       

    let formError={};
    
    let handleValidate=(signupData)=>{
        if(!signupData.username){
            formError.username="Username is Required";
        }
        else if(!signupData.email){
            formError.email="Email is required";
        }
        else if(!signupData.password){
            formError.password="Password is required";
        }
        else if(!signupData.confirmPassword){
            formError.confirmPassword="Confirm password is required";
        }
        else{
            //axios help to send the http requests to the server
            axios.post(`${baseUrl}/signup`, signupData)
            .then((res)=>{
                let {success, message, token} = res.data
                if(success){
                    alert(message)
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
            console.log("Api Data", signupData);
        }        
        setError(formError);
    };
    
    let handleClick=()=>{
        handleValidate(signupData); 
    };
    console.log(error.username);
    console.log(error.email);
    console.log(error.password);
    console.log(error.confirmPassword);

    return(
        <>
            <div className="grid grid-cols-3 gap-4">
                <div className="..."></div>
                <div className="...">
                    <div className="card w-100 h-150 border-4 border-blue-200 m-auto bg-sky-50 rounded-md shadow-xl/20">
                        <h1 className="card-header text-center font-bold text-2xl">Sign Up 🚀</h1>
                        <div className="card-body w-80 h-100 m-auto mt-8">
                            <div className="mb-4">
                                <div>
                                    <label className="font-bold text-base">Username</label>
                                </div>
                                <input className="w-full border border-black-500 h-8 rounded-md" type="text" placeholder="Choose a username" onChange={handleChange} name="username"/>
                                <p className="text-red-600" >{error.username}</p>
                            </div>

                            <div className="mb-4">
                                <div>
                                    <label className="font-bold text-base">Email</label>
                                </div>
                                <input className="w-full border border-black-500 h-8 rounded-md" type="email" placeholder="Enter your email" onChange={handleChange} name="email"/>
                                <p className="text-red-600">{error.email}</p>
                            </div>
                            
                            <div className="mb-4">
                                <div>
                                    <label className="font-bold text-base">Password</label>
                                </div>
                                <input className="w-full border border-black-500 h-8 rounded-md" type="password" placeholder="Create a password" onChange={handleChange} name="password"/>
                                <p className="text-red-600">{error.password}</p>
                            </div>

                            <div className="mb-4">
                                <div>
                                    <label className="font-bold text-base">Confirm Password</label>
                                </div>
                                <input className="w-full border border-black-500 h-8 rounded-md" type="password" placeholder="Confirm your password" onChange={handleChange} name="confirmPassword"/>
                                <p className="text-red-600">{error.confirmpassword}</p>
                            </div>
                            
                            <div className="w-full text-center">
                                <button className="bg-blue-200 rounded shadow-2xl font-semibold border-2 text-center w-full py-2" onClick={handleClick}>Create Account</button>
                            </div>
                            <div className="mt-4 text-center">
                                <Link to="/">Already have an account? Log in</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="..."></div>
            </div>
        </>
    )
};

export default Signup;