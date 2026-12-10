// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import logo from "./images/logo.png";

// const Navbar = (props) => {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("user"));

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     alert("Logout Successfully!");
//     navigate("/login");
//   };

//   return (
//     <div className="navbar-container">
//       <div>
//         <Link className="logo-container" to="/">
//           <img className="navbar-logo" src={logo} alt="PawFinds Logo" />
//           <p>{props.title}</p>
//         </Link>
//       </div>

//       <div>
//         <ul className="navbar-links">
//           <li>
//             <Link to="/">Home</Link>
//           </li>
//           <li>
//             <Link to="/services">Services</Link>
//           </li>
//           <li>
//             <Link to="/pets">Pets</Link>
//           </li>
//           <li>
//             <Link to="/contact">Contact Us</Link>
//           </li>
//         </ul>
//       </div>

//       <div className="navbar-auth">
//         {user ? (
//           <>
//             <Link to="/services">
//               <button className="Navbar-button">Give a Pet</button>
//             </Link>

//             <button className="Navbar-button" onClick={handleLogout}>
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link to="/login">
//               <button className="Navbar-button">Login</button>
//             </Link>

//             <Link to="/signup">
//               <button className="Navbar-button">Signup</button>
//             </Link>
//             {user && (<Link to="/profile"><button className="Navbar-button">Profile</button></Link>)}
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

//export default Navbar;
// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import logo from "./images/logo.png";

// const Navbar = (props) => {

//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("user"));

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     alert("Logout Successfully!");
//     navigate("/login");
//   };

//   return (
//     <div className="navbar-container">

//       <div>
//         <Link className="logo-container" to="/">
//           <img className="navbar-logo" src={logo} alt="PawFinds Logo" />
//           <p>{props.title}</p>
//         </Link>
//       </div>

//       <div>
//         <ul className="navbar-links">
//           <li><Link to="/">Home</Link></li>
//           <li><Link to="/services">Services</Link></li>
//           <li><Link to="/pets">Pets</Link></li>
//           <li><Link to="/contact">Contact Us</Link></li>
//         </ul>
//       </div>

//       <div className="navbar-auth">

//         {user ? (
//           <>
//             {/* <Link to="/services">
//               <button className="Navbar-button">Give a Pet</button>
//             </Link> */}

            
//           </>
//         ) : (
//           <>
//             <Link to="/login">
//               <button className="Navbar-button">Login</button>
//             </Link>

//           </>
//         )}
//         <Link to="/dashboard">
// <button className="Navbar-button"></button>
// </Link>

//       </div>

//     </div>
//   );
// };

// export default Navbar;



import React from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "./images/logo.png";

const Navbar = (props) => {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    alert("Logout Successfully!");
    navigate("/login");
  };

  return (
    <div className="navbar-container">

      <div>
        <Link className="logo-container" to="/">
          <img className="navbar-logo" src={logo} alt="PawFinds Logo" />
          <p>{props.title}</p>
        </Link>
      </div>

      <div>
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/pets">Pets</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
        </ul>
      </div>

      <div className="navbar-auth">

        {user ? (
          <>
          
            {/* Email show */}
            <button
              className="Navbar-button"
              onClick={() => navigate("/dashboard")}
            >
              {user.user.name}
            </button>

            {/* Logout */}
            {/* <button className="Navbar-button" onClick={handleLogout}>
              Logout
            </button> */}

          </>
        ) : (
          <>
            <Link to="/login">
              <button className="Navbar-button">Login</button>
            </Link>
          </>
        )}

      </div>

    </div>
  );
};

export default Navbar;