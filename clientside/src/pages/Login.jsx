import React, { useContext, useState } from 'react';
import assets from '../assets/assets.js';
import { AuthContext } from '../../context/Authcontext.jsx';

const Login = () => {
  
  const [currentState, setCurrentState] = useState("Sign Up"); // "Sign Up" or "Login"
  const [isNextStep, setIsNextStep] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [bio, setBio] = useState("");

  const { login } = useContext(AuthContext);

  const handleSubmit = (e) => {
    e.preventDefault();

  
    if (currentState === "Sign Up") {
      
      if (!isNextStep) {
        setIsNextStep(true);
        return; 
      }

      
      const signupPayload = { fullName, email, password, bio };
      console.log("Final form data:", signupPayload);
      // call auth action for signup
      if (typeof login === "function") {
        login('signup', signupPayload);
      }
      alert("Account created successfully!");
      // reset / go to Login or keep, depending on desired UX:
      setIsNextStep(false);
      setCurrentState("Login");
      return;
    }

    // LOGIN flow
    if (currentState === "Login") {
      const loginPayload = { email, password };
      console.log("Login attempt with:", loginPayload);
      if (typeof login === "function") {
        login('login', loginPayload);
      }
      alert("Logged in!");
      return;
    }
  };

  const startOverSignUp = () => {
    setIsNextStep(false);
    setFullName("");
    setEmail("");
    setPassword("");
    setBio("");
  };

  return (
    <div className="min-h-screen bg-[#120f1d] bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col p-4">
      <div className="text-center">
       <img src={assets.fastchat} alt="logo" className="w-[min(30vw,240px)]" />
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-[min(90vw,350px)] bg-black/20 backdrop-blur-md border border-gray-600 text-white p-6 flex flex-col gap-4 rounded-lg shadow-lg"
      >
        <h2 className="text-2xl flex justify-between items-center font-medium">
          {currentState}
          {/* optional: toggle state by clicking arrow */}
          <img
            src={assets.arrow_icon}
            alt="toggle"
            className="w-5 cursor-pointer"
            onClick={() => {
              // toggle between Login and Sign Up; reset intermediate step
              const next = currentState === "Sign Up" ? "Login" : "Sign Up";
              setCurrentState(next);
              setIsNextStep(false);
            }}
          />
        </h2>

        {/* === SIGN UP === */}
        {currentState === "Sign Up" && (
          <>
            <input
              onChange={(e) => setFullName(e.target.value)}
              value={fullName}
              type="text"
              className="p-3 bg-gray-900/50 border border-gray-500 rounded-md focus:outline-none placeholder:text-gray-400"
              placeholder="Full Name"
              // make readOnly during next step instead of disabled so value is submitted
              readOnly={isNextStep}
              required
            />

            {!isNextStep && (
              <>
                <input
                  type="email"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  placeholder="Email Address"
                  required
                  className="p-3 bg-gray-900/50 border border-gray-500 rounded-md focus:outline-none placeholder:text-gray-400"
                />
                <input
                  type="password"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  placeholder="Password"
                  required
                  className="p-3 bg-gray-900/50 border border-gray-500 rounded-md focus:outline-none placeholder:text-gray-400"
                />
              </>
            )}

            {isNextStep && (
              <textarea
                onChange={(e) => setBio(e.target.value)}
                value={bio}
                rows={4}
                className="p-3 bg-gray-900/50 border border-gray-500 rounded-md focus:outline-none placeholder:text-gray-400"
                placeholder="Write Your Bio"
                required
              />
            )}
          </>
        )}

        {/* === LOGIN === */}
        {currentState === "Login" && (
          <>
            <input
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              placeholder="Email Address"
              required
              className="p-3 bg-gray-900/50 border border-gray-500 rounded-md focus:outline-none placeholder:text-gray-400"
            />
            <input
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              placeholder="Password"
              required
              className="p-3 bg-gray-900/50 border border-gray-500 rounded-md focus:outline-none placeholder:text-gray-400"
            />
          </>
        )}

        <button
          type="submit"
          className="p-3 bg-gradient-to-r from-purple-500 to-violet-700 text-white font-semibold rounded-md cursor-pointer hover:opacity-90 transition-opacity"
        >
          {/* Show "Next" on first signup step, "Create Account" on final signup step */}
          {currentState === "Sign Up"
            ? isNextStep
              ? "Create Account"
              : "Next"
            : "Login Now"}
        </button>

        {/* Terms only required/visible during sign-up */}
        {currentState === "Sign Up" && (
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <input type="checkbox" id="terms" required />
            <label htmlFor="terms">Agree to the terms of use & privacy policy.</label>
          </div>
        )}

        {/* === TOGGLE BETWEEN LOGIN AND SIGNUP === */}
        <div className="flex flex-col gap-2 text-sm text-gray-500">
          {currentState === "Sign Up" ? (
            <p className="text-sm text-gray-400">
              Already have an account?{" "}
              <span
                onClick={() => {
                  setCurrentState("Login");
                  setIsNextStep(false);
                }}
                className="text-violet-500 cursor-pointer hover:underline"
              >
                Login
              </span>
            </p>
          ) : (
            <p className="text-sm text-gray-400">
              Don’t have an account?{" "}
              <span
                onClick={() => {
                  setCurrentState("Sign Up");
                  startOverSignUp();
                }}
                className="text-violet-500 cursor-pointer hover:underline"
              >
                Create one
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default Login;
