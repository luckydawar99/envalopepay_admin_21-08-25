import React, { useEffect, useState } from "react";
import Header from "../Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebarr from "../Sidebar";
import swal from "sweetalert";
import ReactPlayer from "react-player";
import secureLocalStorage from "react-secure-storage";
import axios from "axios";
import Pagination from "react-js-pagination";
import ClipLoader from "react-spinners/ClipLoader";
import toast, { Toaster } from "react-hot-toast";
import "rsuite/DateRangePicker/styles/index.css";
// import 'react-js-pagination/dist/pagination.css';

const Notifications = () => {
  const [bannerimage, setbannerimage] = useState();
  const [title, settitle] = useState();
  const [discription, setdiscription] = useState();
  const [allCustomers, setAllCustomers] = useState([]);
  const [displayedCustomers, setDisplayedCustomers] = useState([]);

  const [itemsPerPage] = useState(10);
  const [activePage, setActivePage] = useState(1);
  const [totalItemsCount, setTotalItemsCount] = useState(0);
  const [kycstatus, setkycstatus] = useState("");

  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState([]);

  let navigate = useNavigate();
  let eidtnotification = () => {
    navigate(`/editnotification`);
  };

  console.log("selectedUsers", selectedUsers);

  let token = secureLocalStorage.getItem("adminidtoken");

  let adddata = () => {
    swal({
      title: "Notification added Successfully",
      text: "Notification inserted sucessfully",
      icon: "success",
      buttons: true,
    });
  };

  const addNotification = (e) => {
    e.preventDefault();

    const userIdsString = (
      Array.isArray(selectedUsers) ? selectedUsers : [selectedUsers]
    ).join(",");

    const formData = new FormData();
    formData.append("image", bannerimage);
    formData.append("title", title);
    formData.append("user_id[]", userIdsString);
    formData.append("description", discription);
    let options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios
      .post(
        `${process.env.REACT_APP_API_KEY}notification/sendAll`,
        formData,
        options
      )
      .then((res) => {
        adddata();
        getcustomerlist();
        settitle("");
        setdiscription("");
        setbannerimage(null);
      })
      .catch((error) => {});
  };

  // user list


  useEffect(() => {
  getcustomerlist();
  setActivePage(1);
}, [search, kycstatus]);

const getcustomerlist = () => {
  setIsLoading(true);

  const params = new URLSearchParams({
    searchValue: search,
  });

  // Only send kyc_status if not ALL
  if (kycstatus !== "ALL") {
    params.append("kyc_status", kycstatus);
  }

  axios
    .get(
      `${process.env.REACT_APP_API_KEY}send_user_notification/getAll?${params.toString()}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    )
    .then((res) => {
      const responseData = res?.data?.data || [];
      setAllCustomers(responseData);
      setTotalItemsCount(responseData.length);
      setSelectedUsers([]);
    })
    .catch((error) => console.error("API Error:", error))
    .finally(() => setIsLoading(false));
};


  // Update displayed data when page changes
  useEffect(() => {
    const startIndex = (activePage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    setDisplayedCustomers(allCustomers.slice(startIndex, endIndex));
  }, [activePage, allCustomers]);



  // user delete
const handleStatusFilterChange = (event) => {
  setkycstatus(event.target.value);
};

  let unblockcustomer = () => {
    swal({
      title: "User Status Changed",
      icon: "success",
    });
  };

  let unblock = (item) => {
    const data = {
      userId: item,
    };

    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios
      .put(`${process.env.REACT_APP_API_KEY}user/status`, data, options)
      .then((res) => {
        unblockcustomer();
        getcustomerlist();
      })
      .catch((error) => {});
  };

  const deleteUser = (id) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this record!",
      icon: "warning",
      buttons: ["Cancel", "Delete"],
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        axios
          .delete(`${process.env.REACT_APP_API_KEY}user/delete/${id}`, {
            headers: {
              Authorization: `Bearer ${token}`,
              // "Content-Type": "application/json",
            },
          })
          .then((res) => {
            toast.success(res?.data?.message || "Delete successful!");
            getcustomerlist();
          })
          .catch((error) => {
            console.error(error);
            toast.error("Failed to delete record!");
          });
      }
    });
  };



  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
  };

  const handleUserSelect = (userId, isChecked) => {
    setSelectedUsers((prev) =>
      isChecked
        ? [...prev, userId.toString()]
        : prev.filter((id) => id !== userId.toString())
    );
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedUsers(displayedCustomers.map((user) => user.id.toString()));
    } else {
      setSelectedUsers([]);
    }
  };

  const renderCustomerData = (customer, index) => {
    const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;

    return (
      <tr key={index}>
        <td>
          <input
            type="checkbox"
            checked={selectedUsers.includes(customer.id.toString())}
            onChange={(e) => handleUserSelect(customer.id, e.target.checked)}
          />
        </td>

        <td>{adjustedIndex}</td>
        <td>{customer?.memberId}</td>
        <td className="text-center">
          <Link
            to="/userdetails1"
            onClick={() => {
              secureLocalStorage.setItem("customerid", customer?.id);
            }}
            className="title-color hover-c1 d-flex align-items-center gap-10">
            {customer?.profileImageUrl ? (
              customer?.profileImageUrl.startsWith("http") ? (
                <img
                  className="avatar rounded-circle "
                  width={40}
                  src={customer?.profileImageUrl}
                  alt="User Profile"
                />
              ) : (
                <img
                  className="avatar rounded-circle "
                  width={40}
                  src={
                    `${process.env.REACT_APP_IMG_URL}` +
                    customer?.profileImageUrl
                  }
                />
              )
            ) : (
              <img
                className="avatar rounded-circle "
                width={40}
                src="./images.png"
                alt="Default Profile"
              />
            )}
            {customer?.userName}
          </Link>
        </td>
        <td>{customer?.mobile}</td>
        <td>
          <div className="mb-1">
            <strong>
              {customer?.email ? (
                <a
                  className="title-color hover-c1"
                  href={`mailto:${customer.email}`}
                  title={customer.email}>
                  {customer.email.length > 15
                    ? customer.email.slice(0, 15) + "..."
                    : customer.email}
                </a>
              ) : (
                "-"
              )}
            </strong>
          </div>
        </td>
        <td>{customer?.kycStatus} </td>
        <td>
          <div onClick={() => unblock(customer?.id)} className="text-center">
            {customer?.active.toString() === "true" ? (
              <div className="btn btn-primary">Active</div>
            ) : (
              <div className="btn btn-danger">Suspended</div>
            )}
          </div>
        </td>
        <td className="text-center">
          {customer?.createdAt
            ? new Date(customer.createdAt).toLocaleDateString("en-CA") // YYYY-MM-DD format
            : ""}
        </td>

        <td className="text-center">
          {customer?.lastLoginTime
            ? new Date(customer.lastLoginTime).toLocaleString()
            : "-"}
        </td>
        <td className="text-center">{customer?.walletBalance?.toFixed(2)}</td>
        <td className="text-center">{customer?.transactionCount} </td>
        <td className="text-center">{customer?.rewardPoint} </td>
        <td className="text-center">{customer?.rewardPointRedeemed} </td>
        <td>
          <div className="d-flex justify-content-center gap-2">
            <Link
              to="/userdetails1"
              onClick={() => {
                secureLocalStorage.setItem("customerid", customer?.id);
              }}
              title="View"
              className="btn btn-outline-info btn-sm square-btn">
              <i className="fa fa-eye" aria-hidden="true"></i>
            </Link>

            <Link
              to={"/useredit"}
              className="btn btn-outline--primary btn-sm cursor-pointer edit"
              onClick={() => {
                secureLocalStorage.setItem("userid", customer?.id);
              }}
              title="Edit">
              <i className="fa fa-pencil-square-o" aria-hidden="true" />
            </Link>
            <a
              onClick={() => deleteUser(customer?.id)}
              className="btn btn-outline-danger btn-sm cursor-pointer delete"
              title="Delete">
              <i className="fa fa-trash-o" aria-hidden="true" />
            </a>
          </div>
          <form>
            <input
              type="hidden"
              name="_token"
              defaultValue="5201ifIgVXHshEaS9xR5L76fdJ1eBw8H5dYCuDvv"
              autoComplete="off"
            />
            <input type="hidden" name="_method" defaultValue="delete" />
          </form>
        </td>
      </tr>
    );
  };
// Handle KYC dropdown change

  return (
    <div>
      <div
        className="container row"
        style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}>
        <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>

        <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
          <div className="mt-3 mb-5">
            <h2 className="h1 mb-0 text-capitalize d-flex align-items-center gap-2">
              <img
                width={20}
                src="https://6valley.6amtech.com/public/assets/back-end/img/push_notification.png"
                alt
              />
              Send notification
            </h2>
          </div>
          <div className="row gx-2 gx-lg-3">
            <div className="col-sm-12 col-lg-12 mb-3 mb-lg-2">
              <div className="card">
                <div className="card-body">
                  <form
                    onSubmit={addNotification}
                    style={{ textAlign: "left" }}
                    encType="multipart/form-data">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <div className="form-group">
                          <label
                            className="title-color text-capitalize"
                            htmlFor="exampleFormControlInput1">
                            Title{" "}
                          </label>
                          <input
                            type="text"
                            name="title"
                            // value={title}
                            onChange={(e) => {
                              settitle(e.target.value);
                            }}
                            className="form-control"
                            placeholder="New notification"
                            required
                            defaultValue={""}
                          />
                        </div>
                        <div className="form-group">
                          <label
                            className="title-color text-capitalize"
                            htmlFor="exampleFormControlInput1">
                            Description{" "}
                          </label>
                          <textarea
                            name="description"
                            className="form-control"
                            required
                            // value={discription}
                            onChange={(e) => {
                              setdiscription(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-group">
                          <center>
                            {bannerimage ? (
                              bannerimage?.name?.endsWith(".mp4") ||
                              bannerimage?.name?.endsWith(".mov") ||
                              bannerimage?.name?.endsWith(".wmv") ||
                              bannerimage?.name?.endsWith(".flv") ||
                              bannerimage?.name?.endsWith(".avi") ||
                              bannerimage?.name?.endsWith(".avchd") ? (
                                <ReactPlayer
                                  controls
                                  className="upload-img-view"
                                  url={URL.createObjectURL(bannerimage)}
                                />
                              ) : (
                                <img
                                  className="upload-img-view"
                                  src={URL.createObjectURL(bannerimage)}
                                  alt="image"
                                />
                              )
                            ) : (
                              <img
                                className="upload-img-view"
                                id="viewer"
                                src="https://6valley.6amtech.com/public/assets/back-end/img/900x400/img1.jpg"
                                alt="image"
                              />
                            )}
                          </center>
                          <label className="title-color text-capitalize">
                            Image{" "}
                          </label>
                          {/* <span className="text-info">(Ratio 1:1)</span> */}
                          <div className="custom-file text-left">
                            <input
                              type="file"
                              name="image"
                              onChange={(e) => {
                                setbannerimage(e.target.files[0]);
                              }}
                              id="customFileEg1"
                              className="custom-file-input"
                              accept=".jpg, .png, .jpeg, .gif, .bmp, .tif, .tiff|image/*"
                            />
                            <label
                              className="custom-file-label"
                              htmlFor="customFileEg1">
                              Choose File
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex justify-content-end gap-3">
                      {/* <button type="reset" className="btn btn-secondary">
                        Reset{" "}
                      </button> */}
                      <button type="submit" className="btn btn--primary">
                        Send All Notification{" "}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            {/* notification list */}
          </div>
          <div className="row align-items-center mt-4 mb-3">
            <div className="col-md-4 col-lg-6 mb-2 mb-md-0">
              <h2 className="h1 mb-0 text-capitalize d-flex align-items-center gap-2">
                <img
                  width="20"
                  src="https://6valley.6amtech.com/public/assets/back-end/img/customer.png"
                  alt=""
                />
                User list
                <span className="badge badge-soft-dark radius-50">
                  {totalItemsCount}
                </span>
              </h2>
            </div>
          </div>

          <div className="card mb-5">
            <div className="px-3 py-4">
              <div className="row gy-2 align-items-center">
                <div className="col-sm-8 col-md-6 col-lg-4">
                  <div className="input-group input-group-merge input-group-custom">
                    <div className="input-group-prepend">
                      <div className="input-group-text">
                        <i className="fa fa-search" aria-hidden="true"></i>
                      </div>
                    </div>
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      type="search"
                      name="searchValue"
                      className="form-control"
                      placeholder="Search here......"
                      aria-label="Search orders"
                    />
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={getcustomerlist}>
                      Search
                    </button>
                  </div>
                </div>

              <div className="col-auto mt-n3">
  <span className="mb-1">Kyc-Status</span>
  <select
    name="withdraw_status_filter"
    onChange={handleStatusFilterChange}
    value={kycstatus}
    className="custom-select min-w-120 withdraw-status-filter"
  >
    <option value="ALL">ALL</option>
    <option value="FULL_KYC">FULL_KYC</option>
    <option value="NON_KYC">NON_KYC</option>
    <option value="MINI_KYC">MINI_KYC</option>
  </select>
</div>
              </div>
            </div>
            {isLoading ? (
              <div className="d-flex justify-content-center align-items-center p-5">
                <ClipLoader
                  visible={true}
                  height="80"
                  width="80"
                  ariaLabel="magnifying-glass-loading"
                  wrapperStyle={{}}
                  wrapperClass="magnifying-glass-wrapper"
                  color="#36d7b7"
                  size={50}
                />
              </div>
            ) : (
              <div className="table-responsive datatable-custom">
                {displayedCustomers.length > 0 ? (
                  <table
                    style={{ textAlign: "left" }}
                    className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100">
                    <thead className="thead-light thead-50 text-capitalize">
                      <tr>
                        <th>
                          <input
                            type="checkbox"
                            onChange={handleSelectAll}
                            checked={
                              selectedUsers.length ===
                                displayedCustomers.length &&
                              displayedCustomers.length > 0
                            }
                          />
                        </th>
                        <th>SL</th>
                        <th>User Id</th>
                        <th>Profile / User Name </th>
                        <th>Mobile Number</th>
                        <th>Email</th>
                        <th>Kyc Status</th>
                        <th className="text-center">Account Status</th>
                        <th className="text-center">Registration Date</th>
                        <th className="text-center">Last Login</th>
                        <th className="text-center">Wallet Balance</th>
                        <th className="text-center">Transaction Count</th>
                        <th className="text-center">Reward Points</th>
                        <th className="text-center">Redeem Points</th>
                        {/* <th className="text-center">Account Status</th> */}
                        <th className="text-center">View</th>
                      </tr>
                    </thead>
                    <tbody>
                      {displayedCustomers.map((customer, index) =>
                        renderCustomerData(customer, index)
                      )}
                    </tbody>
                  </table>
                ) : (
                  <div class="text-center p-4">
                    <img
                      class="mb-3 w-160"
                      src="https://6valley.6amtech.com/public/assets/back-end/img/empty-state-icon/default.png"
                      alt="Image Description"
                    />
                    <p class="mb-0 order-stats__subtitle">No Data found</p>
                  </div>
                )}

                <div className="d-flex justify-content-center mt-4">
                  {totalItemsCount > itemsPerPage && (
                    <Pagination
                      activePage={activePage}
                      itemsCountPerPage={itemsPerPage}
                      totalItemsCount={totalItemsCount}
                      pageRangeDisplayed={5}
                      onChange={handlePageChange}
                      itemClass="page-item"
                      linkClass="page-link"
                      activeClass="active"
                      activeLinkClass="active"
                    />
                  )}
                </div>
              </div>
            )}
            <div className="table-responsive mt-4">
              <div className="px-4 d-flex justify-content-lg-end"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
