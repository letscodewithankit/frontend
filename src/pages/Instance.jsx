import { useState } from "react";

function Instance() {

  const [form, setForm] = useState();
  const divCon=document.getElementById('error-message');

  const handleChange=(e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit=async(e)=>
  {
    e.preventDefault();

    // try {
             
      

    // } catch (error) {
      
    // }
  }
  return (
    <>
  <main>
    <input type="checkbox" id="mobExpand" style={{ display: "none" }} />
    <label className="overlay" htmlFor="mobExpand" />
    <aside>
      <a
        className="aside-op"
        href="index.html"
        data-bs-custom-class="custom-tooltip"
        data-bs-toggle="tooltip"
        data-bs-placement="right"
        data-bs-title="Dashboard"
      >
        <i data-lucide="square-kanban" />
      </a>
      <a
        className="aside-op aside-option-active"
        href="manage_users.html"
        data-bs-custom-class="custom-tooltip"
        data-bs-toggle="tooltip"
        data-bs-placement="right"
        data-bs-title="Manage Users"
      >
        <i data-lucide="square-user-round" />
      </a>
    </aside>
    <section className="wac-main-container">
      <div className="wac-page-top">
        <div className="wac-page-title">
          <i data-lucide="square-user-round" />
          <h4>All Users</h4>
        </div>
        <button
          type="button"
          className="wac-btn wac-btn-outline"
          data-bs-toggle="modal"
          data-bs-target="#addUserModal"
        >
          <span>Add</span>
        </button>
      </div>
      <div className="wac-user-stat">
        <div className="user-stat-card">
          <h5>
            Total Users <b>20</b>
          </h5>
        </div>
        <div className="user-stat-card">
          <h5>
            Total Active User <b>20</b>
          </h5>
        </div>
        <div className="user-stat-card">
          <h5>
            Total Inactive User <b>20</b>
          </h5>
        </div>
      </div>
      <div className="wac-page-table">
        <form>
        <div className="wac-table-options">
          <input
            type="date"
            className="form-control mob-50"
            name="sDate"
            id="sDate"
            placeholder="Start Date"
          />
          <input
            type="date"
            className="form-control mob-50"
            name="eDate"
            id="eDate"
            placeholder="End Date"
          />
          <select id="selPayment" className="form-select mob-50" required="">
            <option selected="">Status</option>
            <option value={1}>Status-1</option>
            <option value={2}>Status-2</option>
          </select>
          <div className="wac-user-search">
            <input
              type="search"
              name="wacUserSearch"
              id="wacUserSearch"
              className="form-control"
            />
            <button type="button" className="wac-user-search-btn">
              <i data-lucide="search" />
            </button>
          </div>
          <button type="button" className="wac-btn wac-btn-outline">
            <span>Apply</span>
          </button>
        </div>
        </form>
        <div className="wac-table-wrapper">
          <div className="wac-table-label">
            <span>Entry History</span>
          </div>
          <table className="wac-table">
            <thead className="wac-thead">
              <tr>
                <th scope="col">S.No.</th>
                <th scope="col">Name</th>
                <th scope="col">Company Name</th>
                <th scope="col">Whatsap No.</th>
                <th scope="col">Email address</th>
                <th scope="col">Added On</th>
                <th scope="col">Instance ID</th>
                <th scope="col">Status</th>
                <th scope="col">Delete</th>
              </tr>
            </thead>
            <tbody className="wac-tbody">
              <tr>
                <td>1</td>
                <td>
                  <a href="user_profile.html">Ayush Chourasia</a>
                </td>
                <td>Ayush Tech Solutions</td>
                <td>8458881208</td>
                <td>achourasia@gmail.com</td>
                <td>10/08/2024</td>
                <td>Ayush@1208</td>
                <td>Active</td>
                <td className="table-op">
                  <button
                    type="button"
                    className="wac-btn"
                    data-bs-toggle="modal"
                    data-bs-target="#deleteModal"
                  >
                    <i data-lucide="trash-2" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
          <div className="wac-table-pagination">
            <a href="/">1</a>
            <a className="page-active" href="/">
              2
            </a>
            <a href="/">3</a>
          </div>
        </div>
      </div>
    </section>
  </main>
  {/* Add User Modal */}
  <div
    className="modal fade"
    id="addUserModal"
    tabIndex={-1}
    aria-labelledby="addUserModalLabel"
    aria-hidden="true"
  >
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">
        <div className="custom-modal-header modal-header">
          <div className="modal-name">
            <span className="custom-modal-title">Add User</span>
          </div>
          <button
            type="button"
            className="wac-btn wac-btn-outline wac-modal-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          >
            <span>
              <i data-lucide="x" />
            </span>
          </button>
        </div>
        <div className="custom-modal-body modal-body">
          <div className="information-container">
          <h5 id="error-message" style={{ backgroundColor: "red", padding:"5px", display:"none"}}>Invalid Credencials</h5>
            <form onSubmit={handleSubmit} className="information-form">
              <div className="information">
                <label htmlFor="userName">Name*</label>
                <input
                  className="form-control"
                  type="text"
                  name="userName"
                  id="userName"
                  placeholder="Enter Name"
                  required=""
                />
              </div>
              <div className="information">
                <label htmlFor="companyName">Company Name</label>
                <input
                  className="form-control"
                  type="text"
                  name="companyName"
                  id="companyName"
                  placeholder="Enter Company Name"
                />
              </div>
              <div className="information">
                <label htmlFor="contactNumber">Contact Number*</label>
                <input
                  className="form-control"
                  type="number"
                  name="contactNumber"
                  id="contactNumber"
                  placeholder="Enter Contact Number"
                  required=""
                />
              </div>
              <div className="information">
                <label htmlFor="emailAddress">Email Address</label>
                <input
                  className="form-control"
                  type="email"
                  name="emailAddress"
                  id="emailAddress"
                  placeholder="Enter Email Address"
                />
              </div>
              <div className="information">
                <label htmlFor="selStatus">Status*</label>
                <select id="selStatus" className="form-select" required="">
                  <option selected="">Status</option>
                  <option value={1}>Status-1</option>
                  <option value={2}>Status-2</option>
                </select>
              </div>
              <div className="information-submit">
                <button type="button" className="wac-btn wac-btn-outline">
                  <span>Submit</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Delete Modal */}
  <div
    className="modal fade"
    id="deleteModal"
    tabIndex={-1}
    aria-labelledby="deleteModalLabel"
    aria-hidden="true"
  >
    <div className="modal-dialog modal-dialog-centered modal-lg">
      <div className="modal-content">
        <div className="custom-modal-header modal-header">
          <div className="modal-name">
            <span className="custom-modal-title">Permanently Delete?</span>
          </div>
          <button
            type="button"
            className="wac-btn wac-btn-outline wac-modal-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          >
            <span>
              <i data-lucide="x" />
            </span>
          </button>
        </div>
        <div className="custom-modal-body modal-body">
          <div className="information-container">
            <div className="information-form">
              <div className="information-delete">
                <span>
                  Are you sure you want to delete this ? This action is not
                  reversable and any information once deleted cannot be
                  retrieved back. All information related to this item will also
                  be deleted.
                </span>
              </div>
              <div className="information-delete">
                <button className="wac-btn wac-btn-outline">
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</>

  )
}

export default Instance