// import "./Login.css";

// function Login() {
//   return (
//    <div className="login-container">
//   <div className="login-mobile">
//     <div className="login-content">

//       <h1>
//         Signin to your
//         <br />
//         PopX account
//       </h1>

//       <p>
//         Lorem ipsum dolor sit amet,
//         <br />
//         consectetur adipiscing elit.
//       </p>

//       <div className="login-group">
//         <label>Email Address</label>
//         <input
//           type="email"
//           placeholder="Enter email address"
//         />
//       </div>

//       <div className="login-group">
//         <label>Password</label>
//         <input
//           type="password"
//           placeholder="Enter password"
//         />
//       </div>

//       <button className="login-btn">
//         Login
//       </button>

//     </div>
    
//   </div>
// </div>
//   );
// }

// export default Login;


import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isValid = email.trim() !== '' && password.trim() !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) {
      navigate('/account');
    }
  };

  return (
    <div className="login-page">
      <h1 className="login-title">
        Signin to your <br /> PopX account
      </h1>
      <p className="login-subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="login-btn" disabled={!isValid}>
          Login
        </button>
      </form>

      <p className="login-footer">
        Don't have an account? <Link to="/signup">Create Account</Link>
      </p>
    </div>
  );
}

export default Login;
