import React from 'react'
import { useForm } from "react-hook-form";
import { useNavigate } from 'react-router-dom';
import './Login.css'

const Login = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }

  } = useForm();


  const navigate = useNavigate(); // Initialize navigation hook

  const submitLogin = async (data) => {
    console.log("Form submitted successfully", data); // Debugging
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Here, you can add authentication logic before navigating
    navigate("/home"); // Redirect to home page after login
  };

  const joinNow = async (data) => {
    console.log("Form submitted successfully", data); // Debugging
    await new Promise((resolve) => setTimeout(resolve, 1000));

    navigate("/signup"); // Redirect to signUp page when clicked
  };


  return (
    <>
      <div className="container">
        <div className="card">

          <form action="" onSubmit={handleSubmit(submitLogin)}>
            <div className="name">Login</div>
            <div>Welcome back! Please enter your details</div>


            <input className="formDesign" placeholder='Email'{...register("email", { required: { value: true, message: "Please enter an email" }})} type="email" />
            {errors.email && <div className="error text-sm text-red-500">{errors.email.message}</div>}
            <br></br>
            <input className="formDesign" placeholder='Password'{...register("password", { required: { value: true, message: "Please enter your password" }, minLength: { value: 8, message: "Min length is 8" }, maxLength: { value: 16, message: "Max length is 16" } })} type="password" />
            {errors.password && <div className="error text-sm text-red-500">{errors.password.message}</div>}
            <input className="formDesign2" type="submit" value="Login" disabled={isSubmitting}/>
            <div className="checkboxContainer">
              <input id="check" type="checkbox" {...register("saveLogin")} />
              <label htmlFor="check">Save login information</label>
            </div>
            <div className="joinNow">
              <span>New to UniStay?</span><span className="joinColor cursor-pointer" onClick={joinNow}>Join now</span>
            </div>
          </form>
        </div>

        <div className="secondGrid">
          <img className="loginPageImage " src="/AccommodationBackground.jpg" alt="Background" />
        </div>
      </div>
    </>
  )
}

export default Login
