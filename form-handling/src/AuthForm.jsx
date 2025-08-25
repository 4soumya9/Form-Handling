import React, { useState } from "react";

const AuthForm = () => {
  const [isSignup, setIsSignup] = useState(false); //toggle
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [touched, setTouched] = useState({
    email: false,
    password: false,
    confirmPassword: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignup) {
      alert("Signup Successful");
    } else {
      alert("Login success");
    }
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    alert("Form Submitted Successfully");
  };
  // Validation
  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
  const validatePassword = (password) =>
    /^(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{6,})/.test(password);

  const isValidEmail = validateEmail(email);
  const isValidPassword = validatePassword(password);

  const isConfirmPasswordValid =
    isSignup && password === confirmPassword && confirmPassword.length > 0;

  // const isFormValid = isValidEmail && isValidPassword;

  const isFormValid = isSignup
    ? isValidEmail && isValidPassword && isConfirmPasswordValid
    : isValidEmail && isValidPassword;

  return (
    <div>
      <h2>{isSignup ? "Signup" : "Login"}</h2>
      <form onSubmit={handleSubmit}>
        {/* //Email */}
        <div>
          <label>Email:</label>
          <input
            value={email}
            type="email"
            onBlur={() => setTouched({ ...touched, email: true })}
            onChange={(e) => setEmail(e.target.value)}
          />
          {touched.email && !isValidEmail && <p>Please enter a valid email</p>}
        </div>
        {/* //password */}
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onBlur={() => setTouched({ ...touched, password: true })}
            onChange={(e) => setPassword(e.target.value)}
          />
          {touched.password && isValidPassword && <p>right password</p>}
        </div>

        {/* Confirm Password - only in Signup */}
        {isSignup && (
          <div>
            <label>Confirm Password</label>
            <input
              type="Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onBlur={() => setTouched({ ...touched, confirmPassword: true })}
            />
            {touched.confirmPassword && !isConfirmPasswordValid && (
              <p>passwords donot match</p>
            )}
          </div>
        )}

        {/* Submit button */}
        <button type="submit" disabled={!isFormValid}>
          {isSignup ? "Sign up" : "Login"}
        </button>
      </form>

      {/* Toggle Button  */}
      <p>
        {isSignup ? "Already have an account" : "Don`t have"}
        <button onClick={() => setIsSignup(!isSignup)}>
          {isSignup ? "Login":"Sign up"}
        </button>
      </p>
    </div>
  );
};

export default AuthForm;
