import React, { useEffect, useState } from "react";
import "../sidebar.css";
import Header from "../Header";
import swal from "sweetalert";
import { Link } from "react-router-dom";
import Sidebarr from "../Sidebar";
import secureLocalStorage from "react-secure-storage";
import axios from "axios";
import Pagination from "react-js-pagination";
const Roledetails = () => {
  const [customerdata, setcustomerdata] = useState();
  const [count, setcount] = useState();
  const [customerorderdata, setcustomerorderdata] = useState();
  const [ProductListfilter, setProductListfilter] = useState([]);
  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 5;
  let deleteproducts = () => {
    swal({
      title: "Are you sure?",
      text: "Are you sure that you want to delete this banner?",
      icon: "success",
      dangerMode: true,
    });
  };

  let customeridd = secureLocalStorage.getItem("customerid");

  let token = secureLocalStorage.getItem("adminidtoken");
  useEffect(() => {
    getcustomerdata();
  }, [0]);
  let getcustomerdata = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      }
    };
    axios
      .get(
        `${process.env.REACT_APP_API_KEY}employeeRole/get/${customeridd}`,
        options
      )
      .then((res) => {

        setcustomerdata(res?.data?.data);
      })
      .catch((error) => {

      });
  };

//   useEffect(() => {
//     getcustomerorderdata();
//   }, [0]);
//   let getcustomerorderdata = () => {


//     const options = {
//       headers: {
//         Authorization: `Bearer ${token}`,
//         'Content-Type': 'application/json',
//       }
//     };

//     axios
//       .get(
//         `${process.env.REACT_APP_API_KEY}team/getMember/${customeridd}`,
//         options
//       )
//       .then((res) => {
//         const responseData = res?.data?.data;

//         setcount(responseData?.length || 0);
//         setcustomerorderdata(responseData || []);
//         setProductListfilter(responseData || []);
//         // setFilteredCategoryList(responseData?.content || []);
//       })
//       .catch((error) => { });
//   };

  useEffect(() => {
    setProductListfilter(customerorderdata);
  }, [customerorderdata]);
  const handleFilter = (event) => {
    const searchTerm = event.target.value.toLowerCase();
    const result = customerorderdata?.filter((item) =>
      item?.name?.toLowerCase().includes(searchTerm) ||
      item?.email?.toLowerCase().includes(searchTerm) ||
      item?.age?.toLowerCase().includes(searchTerm) ||
      item?.mobile?.toLowerCase().includes(searchTerm) ||
      item?.id?.toLowerCase().includes(searchTerm)

    );
    setProductListfilter(result);
    setActivePage(1);
  };

  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
  };

  const renderProductData = (data, index) => {
    const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;
    return (
      <tr>
        <td>{adjustedIndex}</td>
        <td>{data?.id}</td>

        <td className="text-center">
          <Link
            to="/userdetails1"
            onClick={() => {
              secureLocalStorage.setItem("customerid", data?.id);
            }}
            className="title-color hover-c1 d-flex align-items-center gap-10"
          >

            {data?.name}

          </Link>
        </td>
        <td className="text-center">
          {data?.email}

        </td>
        <td className="text-center">

          {data?.password}

        </td>
        <td className="text-center">

          {data?.age}

        </td>
        <td>
          {data?.mobile}

        </td>
        <td className="text-center">
          <span
            style={{
              color: data?.active === true ? "green" : "red",
              fontWeight: "bold",
            }}
          >
            {data?.active === true ? "Active" : "Inactive"}
          </span>
        </td>


        <td className="text-center">
          {new Date(data?.createdDateTime).toLocaleString()}

        </td>
        <td>{new Date(data?.updatedDateTime).toLocaleString()}</td>


        <td className="text-center">
          <div className="d-flex justify-content-center gap-10">
            <Link
              to="/Alltransactiondetails"
              onClick={() => {
                secureLocalStorage.setItem("customerid", data?.id);
              }}

              className="btn btn-outline--primary btn-sm edit square-btn"
              title="View"
            >
              <i class="fa fa-eye" aria-hidden="true"></i>{" "}
            </Link>
          </div>
        </td>
      </tr>
    );
  };
  return (
    <div>
      {/* <Header /> */}
      <div
        className="container row"
        style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}
      >
        <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>

        <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
          <div className="mt-3 mb-5">
            <h2 className="h1 mb-0 text-capitalize d-flex align-items-center gap-2">
              <img
                width={20}
                src="https://6valley.6amtech.com/public/assets/back-end/img/customer.png"
                alt=""
              />
              Role Details 
              <span className="badge badge-soft-dark radius-50">{count}</span>
            </h2>
          </div>
          <div className="row" id="printableArea">
            <div className="col-lg-8 mb-3 mb-lg-0">
              <div className="card">
                <div className="p-3">
                  <div className="row justify-content-end">
                    <div className="col-auto">
                      <form>
                        <div className="input-group input-group-merge input-group-custom">
                          <div className="input-group-prepend">
                            <div className="input-group-text">
                              <i class="fa fa-search" aria-hidden="true"></i>
                            </div>
                          </div>
                          <input
                            onChange={handleFilter}
                            id="datatableSearch_"
                            type="search"
                            name="searchValue"
                            className="form-control"
                            placeholder="Search here"
                            aria-label="Search orders"
                            required
                          />
                          <button type="submit" className="btn btn--primary">
                            Search
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
                <div className="table-responsive datatable-custom">
                  {ProductListfilter?.length > 0 ? (
                    <table className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100">
                      <thead className="thead-light thead-50 text-capitalize">
                        <tr>
                          <th className="text-center">Sl</th>
                          <th className="text-center">ID</th>
                          <th className="text-center">Name</th>
                          <th className="text-center">Email</th>
                          <th className="text-center">Password</th>
                          <th className="text-center">Age</th>
                          <th className="text-center">Mobile</th>
                          <th className="text-center">Active</th>
                          <th className="text-center">Created Date</th>
                          <th className="text-center">Updated Date</th>
                          <th className="text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ProductListfilter.slice(
                          (activePage - 1) * itemsPerPage,
                          activePage * itemsPerPage
                        ).map((data, index) => renderProductData(data, index))}
                      </tbody>
                    </table>
                  ) : (
                    <div class="text-center p-4">
                      <img
                        class="mb-3 w-160"
                        src="https://6valley.6amtech.com/public/assets/back-end/img/empty-state-icon/default.png"
                        alt="Image Description"
                      />
                      <p class="mb-0 order-stats__subtitle">No data found</p>
                    </div>
                  )}
                  <div className="d-flex justify-content-center mt-4">
                    {ProductListfilter?.length > itemsPerPage && (
                      <Pagination
                        activePage={activePage}
                        itemsCountPerPage={itemsPerPage}
                        totalItemsCount={ProductListfilter?.length}
                        pageRangeDisplayed={5}
                        onChange={handlePageChange}
                        itemClass="page-item"
                        linkClass="page-link"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="card">
                <div className="card-body">
                  <h4 className="mb-4 d-flex align-items-center gap-2">
                    <img
                      src="https://6valley.6amtech.com/public/assets/back-end/img/seller-information.png"
                      alt=""
                    />
                    Personal Information
                  </h4>
                  <div className="media d-flex align-items-center gap-3">
                    <div className="media-body d-flex flex-column gap-2">

                      {customerdata?.name && (
                        <div>
                          <span className="title-color hover-c1">
                            Name: <strong>{customerdata?.name}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.description && (
                        <div>
                          <span className="title-color hover-c1">
                            Discription: <strong>{customerdata.description}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.countryCode && (
                        <div>
                          <span className="title-color hover-c1">
                            Country Code: <strong>{customerdata.countryCode}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.dateOfJoin && (
                        <div>
                          <span className="title-color hover-c1">
                            Joining Date: <strong>{customerdata.dateOfJoin}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.employeeCount && (
                        <div>
                          <span className="title-color hover-c1">
                            Employee Count: <strong>{customerdata.employeeCount}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.email && (
                        <div>
                          <span className="title-color hover-c1">
                            Email: <strong>{customerdata.email}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.emailVerified !== undefined && (
                        <div>
                          <span className="title-color hover-c1 d-flex align-items-center gap-2">
                            Email Verified:
                            <span className={`badge px-3 py-1 rounded-pill fw-bold ${customerdata.emailVerified ? "bg-success text-white" : "bg-danger text-white"}`}>
                              {customerdata.emailVerified ? "Verified" : "Not Verified"}
                            </span>
                          </span>
                        </div>
                      )}

                      {customerdata?.ekycAadhaar !== undefined && (
                        <div>
                          <span className="title-color hover-c1 d-flex align-items-center gap-2">
                            Aadhaar Verified:
                            <span className={`badge px-3 py-1 rounded-pill fw-bold ${customerdata.ekycAadhaar ? "bg-success text-white" : "bg-danger text-white"}`}>
                              {customerdata.ekycAadhaar ? "Verified" : "Not Verified"}
                            </span>
                          </span>
                        </div>
                      )}

                      {customerdata?.mobileVerified !== undefined && (
                        <div>
                          <span className="title-color hover-c1 d-flex align-items-center gap-2">
                            Mobile:
                            <span className={`badge px-3 py-1 rounded-pill fw-bold ${customerdata.mobileVerified ? "bg-success text-white" : "bg-danger text-white"}`}>
                              {customerdata.mobileVerified ? "Verified" : "Not Verified"}
                            </span>
                          </span>
                        </div>
                      )}

                      {customerdata?.ekycPan !== undefined && (
                        <div>
                          <span className="title-color hover-c1 d-flex align-items-center gap-2">
                            PAN Verified:
                            <span className={`badge px-3 py-1 rounded-pill fw-bold ${customerdata.ekycPan ? "bg-success text-white" : "bg-danger text-white"}`}>
                              {customerdata.ekycPan ? "Verified" : "Not Verified"}
                            </span>
                          </span>
                        </div>
                      )}
  {customerdata?.createdAt && (
                        <div>
                          <span className="title-color hover-c1">
                            Created Date:{" "}
                            <strong>
                              {new Date(customerdata.createdAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: '2-digit',
                              })}
                            </strong>
                          </span>
                        </div>
                      )}
                      {customerdata?.active !== undefined && (
                        <div>
                          <span className="title-color hover-c1 d-flex align-items-center gap-2">
                            Status:
                            <span className={`badge px-3 py-1 rounded-pill fw-bold ${customerdata.active ? "bg-success text-white" : "bg-danger text-white"}`}>
                              {customerdata.active ? "Active" : "Inactive"}
                            </span>
                          </span>
                        </div>
                      )}

                    </div>
                  </div>
                  {/* <h4 className="mb-2 d-flex align-items-center mt-3 gap-2">
                    <img
                      src="https://6valley.6amtech.com/public/assets/back-end/img/seller-information.png"
                      alt=""
                    />
                    Team Lead Information
                  </h4>
                  <div className="media d-flex align-items-center gap-3">
                    <div className="media-body d-flex flex-column gap-2">

                      {customerdata?.teamLead?.name && (
                        <div>
                          <span className="title-color hover-c1">
                            Name: <strong>{customerdata?.teamLead?.name}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.teamLead?.email && (
                        <div>
                          <span className="title-color hover-c1">
                            Email: <strong>{customerdata?.teamLead?.email}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.teamLead?.age && (
                        <div>
                          <span className="title-color hover-c1">
                            Age: <strong>{customerdata?.teamLead?.age}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.teamLead?.mobile && (
                        <div>
                          <span className="title-color hover-c1">
                            Mobile: <strong>{customerdata?.teamLead?.mobile}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.teamLead?.createdDateTime && (
                        <div>
                          <span className="title-color hover-c1">
                            Created Date:{" "}
                            <strong>
                              {new Date(customerdata.teamLead.createdDateTime).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: '2-digit',
                              })}
                            </strong>
                          </span>
                        </div>
                      )}


                      {customerdata?.teamLead?.active !== undefined && (
                        <div>
                          <span className="title-color hover-c1 d-flex align-items-center gap-2">
                            Status:
                            <span className={`badge px-3 py-1 rounded-pill fw-bold ${customerdata?.teamLead?.active ? "bg-success text-white" : "bg-danger text-white"}`}>
                              {customerdata?.teamLead?.active ? "Active" : "Inactive"}
                            </span>
                          </span>
                        </div>
                      )}

                    </div>
                  </div>

                  <h4 className="mb-2 d-flex align-items-center mt-3 gap-2">
                    <img
                      src="https://6valley.6amtech.com/public/assets/back-end/img/seller-information.png"
                      alt=""
                    />
                    Department Information
                  </h4>
                  <div className="media d-flex align-items-center gap-3">
                    <div className="media-body d-flex flex-column gap-2">

                      {customerdata?.employeeDepartment?.departmentName && (
                        <div>
                          <span className="title-color hover-c1">
                            Name: <strong>{customerdata?.employeeDepartment?.departmentName}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.employeeDepartment?.departmentDescription && (
                        <div>
                          <span className="title-color hover-c1">
                            Discription: <strong>{customerdata?.employeeDepartment?.departmentDescription}</strong>
                          </span>
                        </div>
                      )}

                    
                      {customerdata?.employeeDepartment?.createdAt && (
                        <div>
                          <span className="title-color hover-c1">
                            Created Date:{" "}
                            <strong>
                              {new Date(customerdata?.employeeDepartment?.createdAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: '2-digit',
                              })}
                            </strong>
                          </span>
                        </div>
                      )}


                      {customerdata?.employeeDepartment?.active !== undefined && (
                        <div>
                          <span className="title-color hover-c1 d-flex align-items-center gap-2">
                            Status:
                            <span className={`badge px-3 py-1 rounded-pill fw-bold ${customerdata?.employeeDepartment?.active ? "bg-success text-white" : "bg-danger text-white"}`}>
                              {customerdata?.employeeDepartment?.active ? "Active" : "Inactive"}
                            </span>
                          </span>
                        </div>
                      )}

                    </div>
                  </div> */}

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roledetails;
