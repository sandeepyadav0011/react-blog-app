import { React, useState } from 'react';
// import Navbar from '../Navbar/Navbar';
import { post } from "../../Service/api";
import { SetUser } from '../../Redux/AuthSlice';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
const signUpInitial = {
  profile: "",
  fullname: "",
  email: "",
  password: ""
}
const signInIntial = {
  email: "",
  password: ""
}

const Login = ({ mode, setAuthMode }) => {

  const navigate =useNavigate();

    const dispatch = useDispatch();
  // hide and show password 
  const [showPassword, setShowPassword] = useState(false);


  const [value, setValue] = useState(signUpInitial)
  const [file, setFile] = useState(null);

  const onInputChange = (e) => {
    setValue({ ...value, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {
      let response;

      if (mode === "signup") {
        const formData = new FormData();
        formData.append("fullname", value.fullname);
        formData.append("email", value.email);
        formData.append("password", value.password);
        formData.append("profile", file);
        response = await post('/api/register', formData);
        // Save user in Redux store
      dispatch(SetUser(response.data.user))
       toast.success("Account created successfully!");
        setValue(signUpInitial);
         setAuthMode("null")
         navigate("/")
      } else if (mode === "login") {
        response = await post('/api/login', value);
        // Save user in Redux store
      dispatch(SetUser(response.data.user))
        // console.log(response)
         toast.success("Login successful!");
        setValue(signInIntial);
        console.log(response.data );
        setAuthMode("null")
        navigate("/")
      }
    } catch (error) {

      if (error.response) {
        const status = error.response.status;
        const message = error.response.data?.error || "Something went wrong";

        if (status === 400 && mode === "signup") {
        toast.error("Error: " + message);
        } else if (status === 401 && mode === "login") {
          toast.error("Invalid credentials");
        } else {
          toast.error("Error: " + message);
        }
      } else {

        toast.error("An unexpected error occurred.");
        console.error(error);
      }
    }

  }

  return (
    <>
      {/* Sign In Section */}
      {mode === "login" && (
        <div className="flex items-center  justify-center  bg-base-100  mt-[200px] h-[600px] overflow-x-hidden">
          <div className="flex justify-center px-4 w-[350px] m:px-6 lg:px-8">
            <div className="bg-white shadow-md m-3 rounded-xl w-[320px] flex flex-col gap-2 max-w-md lg:p-8 space-y-6">
              {/* Header */}
              <div className="flex justify-center border-2 border-blue-500 items-center rounded-[5px] h-[50px] bg-[#252828] gap-3">
                <h2 className="text-xl font-bold text-[#2c7dd4]"> B🅛🅞🅖</h2>
              </div>

              {/* Greeting */}
              <div className="flex justify-center items-center flex-col">
                <h3 className="text-m text-gray-900 mb-1.5">𝒲𝑒𝓁𝒸𝑜𝓂𝑒 𝓉𝑜 𝑜𝓊𝓇 𝓈𝓅𝒶𝒸𝑒</h3>
                <h4>𝓌𝒽𝑒𝓇𝑒 𝒾𝒹𝑒𝒶𝓈 𝒸𝑜𝓂𝑒 𝓉𝑜 𝓁𝒾𝒻𝑒!</h4>
              </div>

              {/* Form */}
              <div className="flex justify-center items-center w-[290px]">
                <form onSubmit={handleSubmit} className="space-y-4 flex flex-col w-[270px] gap-4">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="userEmail" className="block text-sm font-medium text-gray-700 mb-1">
                      Email address*
                    </label>
                    <input type="email" name="email" value={value.email} onChange={onInputChange} placeholder="Enter your email address" className="outline-none border-b-2 border-b-[#2c7dd4] w-[250px]" required />
                  </div>

                  <div className="p-3 flex flex-col gap-2">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                      Password*
                    </label>
                    <div className="relative">
                      <input type={showPassword ? "text" : "password"} value={value.password} name="password" onChange={onInputChange} placeholder="············" className="outline-none border-b-2 border-b-[#2c7dd4] w-[250px] pr-10" required />
                      <button type="button" onClick={() => setShowPassword(prev => !prev)} aria-label="Toggle Password Visibility" className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-500">
                        👁️
                      </button>
                    </div>
                  </div>


                  <div className="flex flex-col gap-3">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="checkbox checkbox-primary" />
                      <span className="text-gray-600 text-sm">Remember Me</span>
                    </label>
                    <a href="#" className="text-sm text-primary underline">Forgot Password?</a>
                  </div>
                  <div className="flex justify-center items-center ">
                    <button className="px-6 py-6 w-[130px] bg-blue-600 text-white shadow-[0_8px_20px_rgba(0,0,0,0.2)] cursor-pointer font-semibold rounded-xl shadow-md hover:bg-blue-700 hover:shadow-[0_10px_25px_rgba(0,0,0,0.3)] transition duration-300 ease-in-out">
                      SignIn
                    </button>
                  </div>
                </form>
              </div>

              <div className="divider flex justify-center items-center">or</div>

              <div className="btn btn-outline w-full flex justify-center flex-col cursor-pointer items-center">
                <img src="https://cdn.flyonui.com/fy-assets/blocks/marketing-ui/brand-logo/google-icon.png" alt="Google icon" className="w-5 h-5 mr-2" />
                <h4>Sign in with Google</h4>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sign Up Section */}
      {mode === "signup" && (
        <div className="flex items-center  justify-center  h-[650px] bg-base-100 py-10 overflow-x-hidden">
          <div className="flex justify-center px-4 w-[350px] m:px-6 lg:px-8 min-h-screen items-center">
            <div className="bg-white shadow-md m-3 rounded-xl w-[320px] flex flex-col gap-2 max-w-md lg:p-8 space-y-6">
              {/* Header */}
              <div className="flex justify-center rounded-[5px]  border-2 border-blue-500 items-center  h-[50px] bg-[#252828] gap-3">
                <h2 className="text-xl font-bold text-[#2c7dd4]"> B🅛🅞🅖</h2>
              </div>

              {/* Greeting */}
              <div className="flex justify-center items-center flex-col">
                <h3 className="text-m text-gray-900 mb-1.5">𝒲𝑒𝓁𝒸𝑜𝓂𝑒 𝓉𝑜 𝑜𝓊𝓇 𝓈𝓅𝒶𝒸𝑒</h3>
                <h4>𝓌𝒽𝑒𝓇𝑒 𝒾𝒹𝑒𝒶𝓈 𝒸𝑜𝓂𝑒 𝓉𝑜 𝓁𝒾𝒻𝑒!</h4>
              </div>

              {/* Form */}
              <div className="flex justify-center items-center w-[290px]">
                <form onSubmit={handleSubmit} className="space-y-4 flex  flex-col w-[270px] gap-4">

                  <input
                    type="file"
                    name="Profile"
                    id="file"
                    accept="image/*"
                    className="file:bg-blue-600 file:text-white file:rounded file:px-3 file:py-1 file:border-none file:cursor-pointer text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none w-[250px]"
                    onChange={(e) => setFile(e.target.files[0])}
                    required
                  />

                  <div className="flex flex-col gap-2">
                    <label htmlFor="userName" className="block text-sm font-medium text-gray-700 mb-1">Full Name*</label>
                    <input type="text" name="fullname" value={value.fullname} onChange={onInputChange} placeholder="Enter your Full Name" className="outline-none border-b-2 border-b-[#2c7dd4] w-[250px]" required />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="userEmail" className="block text-sm font-medium text-gray-700 mb-1">Email address*</label>
                    <input type="email" name="email" value={value.email} onChange={onInputChange} placeholder="Enter your email address" className="outline-none border-b-2 border-b-[#2c7dd4] w-[250px]" required />
                  </div>

                  <div className="p-3 flex flex-col gap-2">
                    <label htmlFor="userPassword" className="block text-sm font-medium text-gray-700 mb-1">Password*</label>
                    <div className="relative">
                      <input type={showPassword ? "text" : "password"} value={value.password} onChange={onInputChange} name="password" placeholder="············" className="outline-none border-b-2 border-b-[#2c7dd4] w-[250px] pr-10" required />
                      <button type="button" onClick={() => setShowPassword(prev => !prev)} aria-label="Toggle Password Visibility" className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-500">
                        👁️
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="checkbox checkbox-primary" />
                      <span className="text-gray-600 text-sm">Remember Me</span>
                    </label>

                  </div>
                  <div className="flex justify-center items-center ">
                    <button className="px-6 py-6 w-[130px] bg-blue-600 text-white shadow-[0_8px_20px_rgba(0,0,0,0.2)] cursor-pointer font-semibold rounded-xl shadow-md hover:bg-blue-700 hover:shadow-[0_10px_25px_rgba(0,0,0,0.3)] transition duration-300 ease-in-out">
                      SignUp
                    </button>
                  </div>
                </form>
              </div>


              <div className="divider flex justify-center items-center">or</div>

              <div className="btn btn-outline w-full flex justify-center flex-col cursor-pointer items-center">
                <img src="https://cdn.flyonui.com/fy-assets/blocks/marketing-ui/brand-logo/google-icon.png" alt="Google icon" className="w-5 h-5 mr-2" />
                <h4>Sign up with Google</h4>
              </div>
            </div>
          </div>

        </div>
      )}
    </>
  );
};

export default Login;

