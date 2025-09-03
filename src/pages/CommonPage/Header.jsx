import { useNavigate } from "react-router-dom";
import API from "../../utils/api";

function Header() {

  const navigate=useNavigate();

  const logout = async() => {
    const token=localStorage.getItem("token");
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    
    try {
        const { data }=await API.post('/admin/logout', {token:token})

        alert(data.message)
        console.log(data)
        navigate('/login')
    }
    catch(error)
    {
       if(error)
       {
         alert("Something went wrong")
       }
    }

    navigate("/login"); // ✅ Redirect to login
  };

  return (
     <>
  <meta charSet="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>WAC ~ WhatsApp Central</title>
  <link
    rel="icon"
    type="image/x-icon"
    href="/static/assets/images/favicon.png"
  />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
  <link
    href="https://fonts.googleapis.com/css2?family=MuseoModerno:ital,wght@0,100..900;1,100..900&family=Raleway:ital,wght@0,100..900;1,100..900&display=swap"
    rel="stylesheet"
  />
  <link
    href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
    rel="stylesheet"
    integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"
    crossOrigin="anonymous"
  />
  <link
    rel="stylesheet"
    href="https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css"
  />
  <link rel="stylesheet" href="../../assets/css/style.css" />
  <header>
    <div className="wac-head-info">
      <div className="wac-head-logo">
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
        <svg
          width={63}
          height={21}
          viewBox="0 0 63 21"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M13.8 17.8797L12.264 12.4557H5.4L3.888 17.8797H0L4.872 0.959726H12.792L17.688 17.8797H13.8ZM6.336 9.09573H11.328L9.312 1.91973H8.352L6.336 9.09573Z"
            fill="#E1E1E1"
          />
          <path
            d="M40.7603 18.2157L37.7363 20.2797L34.8083 16.5357C33.1043 17.5677 30.9923 18.1197 28.5683 18.1197C23.3123 18.1197 19.8563 15.9117 19.8563 11.6397C19.8563 8.37573 22.2803 7.00773 24.4163 7.00773C25.9522 7.00773 26.9603 7.65573 27.7283 8.49573V7.53573L23.8883 2.61573V0.959726H36.9923V4.31973H29.1683L35.0003 11.3277C35.7203 10.0077 36.1043 8.37573 36.1043 6.47973H39.9443C39.9443 9.59973 39.0563 12.2637 37.4482 14.2557L40.7603 18.2157ZM28.5683 14.7597C30.1763 14.7597 31.5443 14.4237 32.6483 13.7757L31.2083 11.9277C29.7442 10.0557 28.4722 9.31173 26.7202 9.31173C25.0402 9.31173 23.6963 10.1517 23.6963 11.7837C23.6963 13.8237 25.3763 14.7597 28.5683 14.7597Z"
            fill="#E1E1E1"
          />
          <path
            d="M43.6341 9.40773C43.6341 4.24773 47.2581 0.719727 52.1541 0.719727C56.4021 0.719727 59.6901 3.31173 60.1941 7.00773H56.3541C55.9701 5.01573 54.6981 4.07973 52.1541 4.07973C49.2021 4.07973 47.4741 5.68773 47.4741 9.40773C47.4741 13.1517 48.8421 14.7597 51.6261 14.7597C53.9301 14.7597 55.3701 13.6077 55.3701 11.3277H51.4581V8.44773H60.2901C61.6101 8.44773 62.3301 9.16773 62.3301 10.4877V17.8797H58.4901V12.0477L59.2101 9.40773H58.2501C58.2261 14.7117 56.1381 18.1197 51.4821 18.1197C46.4181 18.1197 43.6341 14.5917 43.6341 9.40773Z"
            fill="#E1E1E1"
          />
        </svg>
      </div>
      <div className="wac-head-title">
        <span>Dashboard</span>
      </div>
    </div>
    <div className="wac-head-option">
      <button
        onClick={logout}
        type="button"
        className="wac-btn wac-logout"
        data-bs-custom-class="custom-tooltip"
        data-bs-toggle="tooltip"
        data-bs-placement="bottom"
        data-bs-title="Logout"
        data-bs-trigger="hover"
      >
        <i data-lucide="power" />
      </button>
    </div>
  </header>
</>
  )
}

export default Header