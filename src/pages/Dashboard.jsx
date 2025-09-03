
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";
import Header from "./CommonPage/Header";

export default function Dashboard() {

  const navigate=useNavigate();

  const [instance, setInstance]=useState(0)
  const [active,setActive]=useState(0)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await API.get("/admin/dashboard", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`, // if protected
          },
        });
        setInstance(data.instance);
        setActive(data.activeInstance);
      } catch (err) {
        console.error("Error fetching dashboard data:", err.response?.data || err.message);
        localStorage.removeItem("token"); // logout if unauthorized
        navigate("/login");
      }
    };

    fetchData();
  }, [navigate]);

  return (
    <>
    <Header/>
     <main>
  <input type="checkbox" id="mobExpand" style={{ display: "none" }} />
  <label className="overlay" htmlFor="mobExpand" />
  <aside>
    <a
      className="aside-op aside-option-active"
      href="/dashboard"
      data-bs-custom-class="custom-tooltip"
      data-bs-toggle="tooltip"
      data-bs-placement="right"
      data-bs-title="Dashboard"
    >
      <i data-lucide="square-kanban" />
    </a>
    <a
      className="aside-op"
      href="/admin/instance"
      data-bs-custom-class="custom-tooltip"
      data-bs-toggle="tooltip"
      data-bs-placement="right"
      data-bs-title="Manage Users"
    >
      <i data-lucide="square-user-round" />
    </a>
  </aside>
  <section className="wac-main-container">
    <div className="dashboard">
      {/* <div className="dash-stat">
        <h5>Total no. of clients onboarded</h5>
        <h3>30</h3>
      </div> */}
      <div className="dash-stat">
        <h5>Total no. of Active users</h5>
        <h3>{active}</h3>
      </div>
      <div className="dash-stat">
        <h5>Total no. of Inactive Users</h5>
        <h3>{instance-active}</h3>
      </div>
      <div className="dash-stat">
        <h5>Total no. of instances created</h5>
        <h3>{instance}</h3>
      </div>
      <div className="dash-stat">
        <h5>Total messages sent</h5>
        <h3>30</h3>
      </div>
      {/* <div className="dash-stat">
        <h5>Total messages sent failure</h5>
        <h3>150</h3>
      </div> */}
    </div>
  </section>
</main>
    </>
  )
}
