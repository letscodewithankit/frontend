import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";
export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const navigate= useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();

  const divCon=document.getElementById('error-message');

  try {
    const { data } = await API.post("/admin/login", form);
    localStorage.setItem("token", data.token);
    alert("Login Successfully")
     navigate("/dashboard");
     divCon.style.display="none"
  } catch (error) {
    if (error.response) {
      // Server responded with a status outside 2xx
      divCon.style.display="flex"
      divCon.innerHTML="Login failed. Please try again.";
    } else if (error.request) {
      // No response from server
      divCon.style.display="flex"
      divCon.innerHTML="No response from server. Please check your backend.";
    } else {
      // Something else went wrong
     divCon.style.display="flex"
      divCon.innerHTML="Something went wrong";
    }
  }
};


  return (
    <>
  <main>
    <div className="login-wrapper">
      <div className="login-container">
        <div className="login-logo">
          <svg
            width={57}
            height={19}
            viewBox="0 0 57 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.61002 19C6.14791 19 4.84434 18.7034 3.69931 18.1102C2.55429 17.4995 1.64708 16.6446 0.977676 15.5455C0.325892 14.4463 0 13.1377 0 11.6198V0.340221H4.94123V11.6983C4.94123 12.2741 5.04692 12.7888 5.25831 13.2424C5.48732 13.6786 5.79559 14.0275 6.18314 14.2893C6.5883 14.551 7.06393 14.6818 7.61002 14.6818C8.15611 14.6818 8.63174 14.551 9.0369 14.2893C9.44206 14.0275 9.75034 13.6786 9.96173 13.2424C10.1731 12.7888 10.2788 12.2741 10.2788 11.6983V0.340221H15.2729V11.6983C15.2729 12.2741 15.3786 12.7888 15.59 13.2424C15.8014 13.6786 16.1096 14.0275 16.5148 14.2893C16.92 14.551 17.3956 14.6818 17.9417 14.6818C18.4878 14.6818 18.9546 14.551 19.3421 14.2893C19.7473 14.0275 20.0556 13.6786 20.267 13.2424C20.496 12.7888 20.6105 12.2741 20.6105 11.6983V0.340221H25.5253V11.6198C25.5253 13.1377 25.1994 14.4463 24.5476 15.5455C23.8958 16.6446 22.9974 17.4995 21.8524 18.1102C20.725 18.7034 19.4214 19 17.9417 19C17.237 19 16.5676 18.9215 15.9335 18.7645C15.2993 18.6074 14.718 18.3806 14.1895 18.084C13.661 17.7874 13.1854 17.4298 12.7626 17.011C12.3399 17.4123 11.8642 17.77 11.3358 18.084C10.8073 18.3806 10.226 18.6074 9.5918 18.7645C8.97524 18.9215 8.31465 19 7.61002 19Z"
              fill="url(#paint0_linear_644_4236)"
            />
            <path
              d="M25.4346 18.6598L31.38 2.56474C31.7147 1.70983 32.2431 1.073 32.9654 0.654271C33.6876 0.21809 34.5068 0 35.4228 0C36.3388 0 37.158 0.209367 37.8802 0.6281C38.6201 1.04683 39.1485 1.68366 39.4656 2.53857L45.4109 18.6598H39.9941L38.9107 15.3099H31.8292L30.693 18.6598H25.4346ZM33.0182 11.332H37.7481L35.7135 4.71074C35.6958 4.64096 35.6606 4.58861 35.6078 4.55372C35.5549 4.51883 35.4933 4.50138 35.4228 4.50138C35.3699 4.50138 35.3171 4.51883 35.2643 4.55372C35.229 4.58861 35.1938 4.64096 35.1586 4.71074L33.0182 11.332Z"
              fill="url(#paint1_linear_644_4236)"
            />
            <path
              d="M54.1727 18.6598C52.5872 18.6598 51.1692 18.433 49.9185 17.9793C48.6677 17.5257 47.602 16.8889 46.7212 16.0689C45.8404 15.2489 45.1622 14.2805 44.6866 13.1639C44.2286 12.0473 43.9995 10.826 43.9995 9.5C43.9995 8.17401 44.2286 6.95271 44.6866 5.83609C45.1622 4.71947 45.8404 3.75115 46.7212 2.93113C47.602 2.11111 48.6677 1.47429 49.9185 1.02066C51.1692 0.567034 52.5872 0.340221 54.1727 0.340221H57V4.39669H54.3312C53.5033 4.39669 52.7634 4.52755 52.1116 4.78926C51.4775 5.05096 50.9402 5.41736 50.4998 5.88843C50.0594 6.34206 49.7247 6.88292 49.4957 7.51102C49.2667 8.12167 49.1522 8.78466 49.1522 9.5C49.1522 10.2153 49.2667 10.8871 49.4957 11.5152C49.7247 12.1433 50.0594 12.6841 50.4998 13.1377C50.9402 13.5914 51.4775 13.949 52.1116 14.2107C52.7634 14.4725 53.5033 14.6033 54.3312 14.6033H57V18.6598H54.1727Z"
              fill="url(#paint2_linear_644_4236)"
            />
            <defs>
              <linearGradient
                id="paint0_linear_644_4236"
                x1="0.183871"
                y1="-4.14068e-07"
                x2="57.1093"
                y2="19.2208"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#25D366" />
                <stop offset={1} stopColor="#FFBE4A" />
              </linearGradient>
              <linearGradient
                id="paint1_linear_644_4236"
                x1="0.183871"
                y1="-4.14068e-07"
                x2="57.1093"
                y2="19.2208"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#25D366" />
                <stop offset={1} stopColor="#FFBE4A" />
              </linearGradient>
              <linearGradient
                id="paint2_linear_644_4236"
                x1="0.183871"
                y1="-4.14068e-07"
                x2="57.1093"
                y2="19.2208"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#25D366" />
                <stop offset={1} stopColor="#FFBE4A" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <h1 className="login-title">
          Welcome to <i>WAC</i> WhatsApp Central
        </h1>
        <p className="login-sub">
          Your one-stop dashboard to manage, monitor, and automate WhatsApp
          notifications for your clients.
        </p>
        <h5 id="error-message" style={{ backgroundColor: "red", padding:"5px", display:"none"}}>Invalid Credencials</h5>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="information information-login">
            <label htmlFor="emailAddress">Email Address</label>
            <input
              className="form-control"
              type="email"
              name="email"
              onChange={handleChange}
              id="emailAddress"
              placeholder="Enter Email Address"
            />
          </div>
          <div className="information information-login">
            <label htmlFor="password">Password</label>
            <input
              className="form-control"
              type="password"
              name="password"
              onChange={handleChange}
              id="password"
              placeholder="Enter Password"
            />
            <a className="forget-link" href="forget_password.html">
              Forget Password
            </a>
          </div>
          <div className="information-submit">
            <button type="submit" className="wac-btn wac-btn-outline">
              <span>Login</span>
            </button>
          </div>
        </form>
        <p>Powered by A&amp;G Tech Studios</p>
      </div>
    </div>
  </main>
</>
  );
}
