import React, { useEffect, useMemo, useState } from "react";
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

const ITEMS_PER_PAGE = 10;

const Notifications = () => {
  const [bannerimage, setBannerimage] = useState(null);
  const [title, setTitle] = useState("");
  const [discription, setDiscription] = useState("");

  const [allCustomers, setAllCustomers] = useState([]);           
  const [activePage, setActivePage] = useState(1);             
  const [search, setSearch] = useState("");
  const [kycstatus, setKycstatus] = useState("");              
  const [isLoading, setIsLoading] = useState(false);

  const [selectedUsers, setSelectedUsers] = useState([]);         // array of string ids (selected across pages)

  const navigate = useNavigate();
  const token = secureLocalStorage.getItem("adminidtoken");
  const normalizeId = (id) => id?.toString?.() ?? "";

const filteredCustomers = useMemo(() => {
  let data = [...allCustomers];

  if (kycstatus && kycstatus !== "ALL") {
    data = data.filter((c) => c?.kycStatus === kycstatus);
  }

  if (search?.trim()) {
    const q = search.trim().toLowerCase();
    data = data.filter((c) => {
      const name = c?.userName?.toLowerCase?.() || "";
      const email = c?.email?.toLowerCase?.() || "";
      const mobile = (c?.mobile ?? "").toString();
      const memberId = (c?.memberId ?? "").toString().toLowerCase();
      return (
        name.includes(q) ||
        email.includes(q) ||
        mobile.includes(q) ||
        memberId.includes(q)
      );
    });
  }

  return data;
}, [allCustomers, kycstatus, search]);


  const totalItemsCount = filteredCustomers.length;

  const displayedCustomers = useMemo(() => {
    const startIndex = (activePage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredCustomers.slice(startIndex, endIndex);
  }, [filteredCustomers, activePage]);

  useEffect(() => {
    setActivePage(1);
    setSelectedUsers([]);
  }, [kycstatus, search]);

 
  const getcustomerlist = async() => {
    setIsLoading(true);
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };
    const params = new URLSearchParams({
  kyc_status: kycstatus === "ALL" ? "" : kycstatus, 
      searchValue: search,
     
    });

    const url = `${
      process.env.REACT_APP_API_KEY
    }send_user_notification/getAll?${params.toString()}`;

   await axios
      .get(url, options)
      .then((res) => {
        const responseData = res?.data?.data || [];
        setAllCustomers(responseData);
      })
      .catch((error) => {
        console.error("API Error:", error);
        toast.error("Failed to load users");
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    getcustomerlist();
  }, [kycstatus, search]);


  const adddata = () => {
    swal({
      title: "Notification added Successfully",
      text: "Notification inserted successfully",
      icon: "success",
      buttons: true,
    });
  };

const addNotification = (e) => {
  e.preventDefault();

  const selected = Array.isArray(selectedUsers) ? selectedUsers : [];
  if (!selected.length) {
    toast.error("Please select at least one user");
    return;
  }

  const formData = new FormData();
  formData.append("title", title);
  formData.append("description", discription);
  if (bannerimage) {
    formData.append("image", bannerimage);
  }

  // Append each user_id separately
  selected.forEach((userId) => {
    formData.append("user_id[]", userId); // use "user_id[]" to indicate array
  });

  const options = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  };

  axios
    .post(`${process.env.REACT_APP_API_KEY}notification/sendAll`, formData, options)
    .then(() => {
      adddata();
      getcustomerlist();
      setTitle("");
      setDiscription("");
      setBannerimage(null);
      setSelectedUsers([]);
      toast.success("Notification sent successfully");
    })
    .catch((error) => {
      console.error(error);
      toast.error("Failed to send notification");
    });
};



  const unblockcustomer = () => {
    swal({
      title: "User Status Changed",
      icon: "success",
    });
  };

  const unblock = (userId) => {
    const data = { userId };

    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios
      .put(`${process.env.REACT_APP_API_KEY}user/status`, data, options)
      .then(() => {
        unblockcustomer();
        getcustomerlist();
      })
      .catch((error) => {
        console.error(error);
        toast.error("Failed to change status");
      });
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
            headers: { Authorization: `Bearer ${token}` },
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


const handleStatusFilterChange = (event) => {
    const selectedStatus = event.target.value;
    if (selectedStatus === "ALL") {
      setKycstatus("");
    } else {
      setKycstatus(selectedStatus);
    }
    setActivePage(1);
  };



  const handleUserSelect = (userId, isChecked) => {
    const id = normalizeId(userId);
    setSelectedUsers((prev) =>
      isChecked ? Array.from(new Set([...prev, id])) : prev.filter((x) => x !== id)
    );
  };

  // Select ALL across ALL filtered pages
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedUsers(filteredCustomers.map((u) => normalizeId(u.id)));
    } else {
      setSelectedUsers([]);
    }
  };

  const isAllFilteredSelected =
    filteredCustomers.length > 0 &&
    selectedUsers.length === filteredCustomers.length;

  // ============================
  // Render Row
  // ============================
  const renderCustomerRow = (customer, index) => {
    const adjustedIndex = (activePage - 1) * ITEMS_PER_PAGE + index + 1;
    const idStr = normalizeId(customer?.id);

    return (
      <tr key={idStr}>
        <td>
          <input
            type="checkbox"
            checked={selectedUsers.includes(idStr)}
            onChange={(e) => handleUserSelect(customer?.id, e.target.checked)}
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
            className="title-color hover-c1 d-flex align-items-center gap-10"
          >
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
                  src={`${process.env.REACT_APP_IMG_URL}${customer?.profileImageUrl}`}
                  alt="User Profile"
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
                  title={customer.email}
                >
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

        <td>{customer?.kycStatus || "-"}</td>

        <td>
          <div onClick={() => unblock(customer?.id)} className="text-center">
            {customer?.active?.toString() === "true" ? (
              <div className="btn btn-primary">Active</div>
            ) : (
              <div className="btn btn-danger">Suspended</div>
            )}
          </div>
        </td>

        <td className="text-center">
          {customer?.createdAt
            ? new Date(customer.createdAt).toLocaleDateString("en-CA")
            : ""}
        </td>

        <td className="text-center">
          {customer?.lastLoginTime ? new Date(customer.lastLoginTime).toLocaleString() : "-"}
        </td>

        <td className="text-center">
          {typeof customer?.walletBalance === "number"
            ? customer.walletBalance.toFixed(2)
            : "-"}
        </td>

        <td className="text-center">{customer?.transactionCount ?? "-"}</td>
        <td className="text-center">{customer?.rewardPoint ?? "-"}</td>
        <td className="text-center">{customer?.rewardPointRedeemed ?? "-"}</td>

        <td>
          <div className="d-flex justify-content-center gap-2">
            <Link
              to="/userdetails1"
              onClick={() => {
                secureLocalStorage.setItem("customerid", customer?.id);
              }}
              title="View"
              className="btn btn-outline-info btn-sm square-btn"
            >
              <i className="fa fa-eye" aria-hidden="true"></i>
            </Link>

            <Link
              to={"/useredit"}
              className="btn btn-outline--primary btn-sm cursor-pointer edit"
              onClick={() => {
                secureLocalStorage.setItem("userid", customer?.id);
              }}
              title="Edit"
            >
              <i className="fa fa-pencil-square-o" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => deleteUser(customer?.id)}
              className="btn btn-outline-danger btn-sm cursor-pointer delete"
              title="Delete"
            >
              <i className="fa fa-trash-o" aria-hidden="true" />
            </button>
          </div>
        </td>
      </tr>
    );
  };

  // ============================
  // UI
  // ============================
  return (
        <div>
             <Toaster />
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
              alt="push"
            />
            Send notification
          </h2>
        </div>

        {/* Create Notification */}
        <div className="row gx-2 gx-lg-3">
          <div className="col-sm-12 col-lg-12 mb-3 mb-lg-2">
            <div className="card">
              <div className="card-body">
                <form onSubmit={addNotification} style={{ textAlign: "left" }} encType="multipart/form-data">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label className="title-color text-capitalize">Title</label>
                        <input
                          type="text"
                          name="title"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          className="form-control"
                          placeholder="New notification"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label className="title-color text-capitalize">Description</label>
                        <textarea
                          name="description"
                          className="form-control"
                          required
                          value={discription}
                          onChange={(e) => setDiscription(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-group">
                        <center>
                          {bannerimage ? (
                            bannerimage?.name?.match(/\.(mp4|mov|wmv|flv|avi|avchd)$/i) ? (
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
                                style={{ maxHeight: 200, objectFit: "contain" }}
                              />
                            )
                          ) : (
                            <img
                              className="upload-img-view"
                              id="viewer"
                              src="https://6valley.6amtech.com/public/assets/back-end/img/900x400/img1.jpg"
                              alt="image"
                              style={{ maxHeight: 200, objectFit: "contain" }}
                            />
                          )}
                        </center>

                        <label className="title-color text-capitalize">Image</label>
                        <div className="custom-file text-left">
                          <input
                            type="file"
                            name="image"
                            onChange={(e) => setBannerimage(e.target.files[0])}
                            id="customFileEg1"
                            className="custom-file-input"
                            accept=".jpg,.png,.jpeg,.gif,.bmp,.tif,.tiff,video/*"
                          />
                          <label className="custom-file-label" htmlFor="customFileEg1">
                            Choose File
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex justify-content-end gap-3">
                    <button type="submit" className="btn btn--primary">
                      Send All Notification
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
</div>
          {/* User list header */}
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

          {/* Filters */}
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
                      placeholder="Search here..."
                      aria-label="Search orders"
                    />
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={() => {
                        // optional: re-fetch or just rely on local filter
                        // getcustomerlist();
                        setActivePage(1);
                      }}
                    >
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
                    className="custom-select min-w-120 withdraw-status-filter">
                    <option value="ALL">ALL</option>
                    <option value="FULL_KYC">FULL_KYC</option>
                    <option value="NON_KYC">NON_KYC</option>
                    <option value="MINI_KYC">MINI_KYC</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Table */}
            {isLoading ? (
              <div className="d-flex justify-content-center align-items-center p-5">
                <ClipLoader
                  visible={true}
                  ariaLabel="loading-users"
                  color="#36d7b7"
                  size={50}
                />
              </div>
            ) : (
              <div className="table-responsive datatable-custom">
                {displayedCustomers.length > 0 ? (
                  <table
                    style={{ textAlign: "left" }}
                    className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100"
                  >
                    <thead className="thead-light thead-50 text-capitalize">
                      <tr>
                        <th>
                         
                          <input
                            type="checkbox"
                            onChange={handleSelectAll}
                            checked={isAllFilteredSelected}
                            aria-label="Select all filtered users"
                          />
                        </th>
                        <th>SL</th>
                        <th>User Id</th>
                        <th>Profile / User Name</th>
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
                        <th className="text-center">Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {displayedCustomers.map((customer, idx) =>
                        renderCustomerRow(customer, idx)
                      )}
                    </tbody>
                  </table>
                ) : (
                  <div className="text-center p-4">
                    <img
                      className="mb-3 w-160"
                      src="https://6valley.6amtech.com/public/assets/back-end/img/empty-state-icon/default.png"
                      alt="No Data"
                    />
                    <p className="mb-0 order-stats__subtitle">No Data found</p>
                  </div>
                )}

                {/* Pagination */}
                <div className="d-flex justify-content-center mt-4">
                  {totalItemsCount > ITEMS_PER_PAGE && (
                    <Pagination
                      activePage={activePage}
                      itemsCountPerPage={ITEMS_PER_PAGE}
                      totalItemsCount={totalItemsCount}
                      pageRangeDisplayed={5}
                      onChange={(page) => setActivePage(page)}
                      itemClass="page-item"
                      linkClass="page-link"
                      activeClass="active"
                      activeLinkClass="active"
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        
      </div>
    </div>
    </div>
  );
};

export default Notifications;

