import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import swal from "sweetalert";
import axios from "axios";
import secureLocalStorage from "react-secure-storage";
import toast, { Toaster } from "react-hot-toast";
import Pagination from "react-js-pagination";
import ReactPlayer from "react-player";
import ClipLoader from "react-spinners/ClipLoader";
import { DateRangePicker } from "rsuite";

const Tasklist = () => {
  let navigate = useNavigate();
  const [customerlist, setcustomerlist] = useState([]);
  const [count, setcount] = useState();
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [dateRange, setDateRange] = useState([null, null]);
  const [transactionList, setTransactionList] = useState([]);
  const [priorityupdate, setpriorityupdate] = useState("");
  const [filteredCategoryList, setFilteredCategoryList] = useState([]);
  const [activePage, setActivePage] = useState(1);

  let banneredit = () => {
    navigate(`/edittask`);
  };

  let token = secureLocalStorage.getItem("adminidtoken");
  // task status change
  let unblockcustomer = () => {
    swal({
      title: "User Status Changed",
      icon: "success",
    });
  };

  let unblock = (item) => {

    const options = {
      headers: {
        Authorization: `Bearer ${token}`

      }
    };
    axios
      .put(
        `${process.env.REACT_APP_API_KEY}task/status/${item}`,
      {},
        options
      )
      .then((res) => {
        unblockcustomer();
        getcustomerlist();
      })
      .catch((error) => { });
  };


  let deletebanner = (item) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this banner file!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        let deletebannerimage = () => {
          let options = {
            headers: {
              Authorization: token,
            },
          };
          axios
            .delete(
              `${process.env.REACT_APP_API_KEY}admin/banners/delete/${item}`,
              options
            )
            .then((res) => {
              getcustomerlist();
            })
            .catch((error) => { });
        };
        deletebannerimage();
        swal("Poof! Your banner file has been deleted!", {
          icon: "success",
        });
      } else {
        swal("Your banner is safe!");
      }
    });
  };

  let add_banner = () => {
    navigate(`/Addtask`);
  };

  useEffect(() => {
    setActivePage(1);
  }, [search, priorityupdate, dateRange]);

  // Main fetch logic
  useEffect(() => {
    getcustomerlist();
  }, [priorityupdate, activePage, itemsPerPage, search, dateRange]);

  let getcustomerlist = () => {
    setIsLoading(true);

    const [start, end] = dateRange;

    const params = new URLSearchParams({
      // active: "1",
      searchValue: search || '',
      pageNumber: (activePage - 1).toString(),
      // pageNumber: (2).toString(),
      pageSize: itemsPerPage.toString(),
    });

    // Only add priority param if it's not empty (i.e. not "ALL")
    if (priorityupdate && priorityupdate !== "ALL") {
      params.append('priority', priorityupdate);
    }

    if (start && end) {
      params.append('startDate', start);
      params.append('endDate', end);
    }

    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}task/getByFilter?${params.toString()}`, options)
      .then((res) => {
        const responseData = res?.data?.data;

        // Adjust based on paginated vs non-paginated response
        setcount(responseData?.totalElements || 0); // Use `length` if not paginated
        setcustomerlist(responseData?.content || []);
        setFilteredCategoryList(responseData?.content || []);
        setTransactionList(responseData?.content);
      })
      .catch((error) => {
        console.error("Fetch error:", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };


  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
  };
  const handleStatusFilterChange = (event) => {
    const selectedStatus = event.target.value;
    setpriorityupdate(selectedStatus === "ALL" ? "" : selectedStatus);
    setActivePage(1);
  };

  const renderBannerData = (bannerdata, index) => {
    const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;
    return (
      <tr id={`data-${index}`}>
        <td className="pl-xl-5">{adjustedIndex}</td>
        <td>{bannerdata?.taskId}</td>
        <td className="text-center">
                  <Link
                    // to="/userdetails1"
                    // onClick={() => {
                    //   secureLocalStorage.setItem("customerid", customer?.id);
                    // }}
                    className="title-color hover-c1 d-flex align-items-center gap-10">
                    {bannerdata?.attachmentUrl ? (
                      bannerdata?.attachmentUrl.startsWith("http") ? (
                        <img
                          className="avatar rounded-circle "
                          width={40}
                          src={bannerdata?.attachmentUrl}
                          alt="User Profile"
                        />
                      ) : (
                        <img
                          className="avatar rounded-circle "
                          width={40}
                          src={
                            `${process.env.REACT_APP_IMG_URL}` +
                            bannerdata?.attachmentUrl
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
                   
                  </Link>
                </td>
        <td>{bannerdata?.title}</td>
        <td>{bannerdata?.description}</td>
        <td className="text-center">{bannerdata?.teamName || 'N/A'}</td>
        <td className="text-center">{bannerdata?.employeeName || 'N/A'}</td>
        {/* <td>{bannerdata?.createdBy || "N/A"}</td> */}
        <td>{bannerdata?.createdAt ? new Date(bannerdata?.createdAt).toLocaleDateString() : 'N/A'}</td>
        <td>{bannerdata?.dueDate ? new Date(bannerdata?.dueDate).toLocaleDateString() : 'N/A'}</td>
        <td>{bannerdata?.priority}</td>
        <td>{bannerdata?.assignTo}</td>
        {/* <td>{bannerdata?.status}</td> */}
        <td>
          <div onClick={() => unblock(bannerdata?.id)} className="text-center">
            {bannerdata?.active.toString() === "true" ? (
              <div className="btn btn-primary">Pending</div>
            ) : (
              <div className="btn btn-danger">Complete</div>
            )}
          </div>
        </td>


        <td>
          <div className="d-flex gap-10 justify-content-center">
            <span
              className="btn btn-outline--primary btn-sm cursor-pointer edit"
              onClick={() => {
                banneredit(
                  secureLocalStorage.setItem("banner_id", bannerdata?.id)
                );
              }}
              title="Edit"
            >
              <i className="fa fa-pencil-square-o" aria-hidden="true" />
            </span>
            <a
              onClick={() => {
                deletebanner(bannerdata?.id);
              }}
              className="btn btn-outline-danger btn-sm cursor-pointer delete"
              title="Delete"
              id={index + 1}
            >
              <i className="fa fa-trash-o" aria-hidden="true" />
            </a>
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div>
      <Toaster />
      {/* <Header /> */}
      <div
        className="container row"
        style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}
      >
        <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>
        <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
          <div className="mt-3 mb-5">
            <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
              <h2 className="h1 mb-1 text-capitalize d-flex align-items-center gap-2">
                <img
                  width={20}
                  src="https://6valley.6amtech.com/public/assets/back-end/img/banner.png"
                  alt="Banner icon"
                />
                Task
                <span className="badge badge-soft-dark radius-50 fz-12">
                  {count}
                </span>
              </h2>
            </div>

            <div className="row" id="banner-table">
              <div className="col-md-12">
                <div className="card">
                  <div className="px-3 py-4">
                    <div className="row gx-3 gy-2 align-items-center">
                      {/* Search Bar */}
                      <div className="col-md-4">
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

                      <div className="col-md-4">
                        <DateRangePicker
                          onChange={(range) => {
                            if (range && Array.isArray(range)) {
                              const [start, end] = range;

                              const isValidStart =
                                start instanceof Date && !isNaN(start);
                              const isValidEnd = end instanceof Date && !isNaN(end);

                              if (isValidStart && isValidEnd) {
                                const formatDate = (date) =>
                                  date.getFullYear() +
                                  "-" +
                                  String(date.getMonth() + 1).padStart(2, "0") +
                                  "-" +
                                  String(date.getDate()).padStart(2, "0");

                                const startFormatted = formatDate(start);
                                const endFormatted = formatDate(end);

                                setDateRange([startFormatted, endFormatted]);
                              } else {
                                setDateRange([null, null]);
                              }
                            } else {
                              setDateRange([null, null]);
                            }
                          }}
                        />
                      </div>

                      <div className="col-md-3 mt-n3">
                        <span class="mb-1">PRIORITY</span>
                        <select
                          id="priority_filter"
                          name="priority_filter"
                          onChange={handleStatusFilterChange}
                          value={priorityupdate}
                          className="form-control"
                        >
                          <option value="ALL">ALL</option>
                          <option value="LOW">LOW</option>
                          <option value="MEDIUM">MEDIUM</option>
                          <option value="HIGH">HIGH</option>
                          <option value="CRITICAL">CRITICAL</option>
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
                        color="#36d7b7" size={50}
                      />
                    </div>

                  ) : (
                    <div className="table-responsive">
                      {filteredCategoryList.length > 0 ? (
                        <table
                          id="columnSearchDatatable"
                          style={{ textAlign: "left" }}
                          className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100"
                        >
                          <thead className="thead-light thead-50 text-capitalize">
                            <tr>
                              <th className="pl-xl-5">SL</th>
                              <th>Task Id </th>
                              <th>Image </th>
                              <th>Title</th>
                              <th>Description</th>
                              <th>Team Name</th>
                              <th>Employee Name</th>
                              {/* <th>Created By</th> */}
                              <th>Created Date</th>
                              <th>Due Date</th>
                              <th>Priority</th>
                              <th>Assign</th>
                              <th>Status</th>
                              {/* <th>Add Slide</th> */}
                              <th className="text-center">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredCategoryList
                              .slice(
                                (activePage - 1) * itemsPerPage,
                                activePage * itemsPerPage
                              )
                              .map((bannerdata, index) => {
                                return renderBannerData(bannerdata, index);
                              })}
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

                      <div className="table-responsive mt-4">
                        <div className="px-4 d-flex justify-content-lg-center">
                          <div className="d-flex justify-content-center mt-4">
                            {count > itemsPerPage && (
                              <Pagination
                                activePage={activePage}
                                itemsCountPerPage={itemsPerPage}
                                totalItemsCount={count}
                                pageRangeDisplayed={5}
                                onChange={(page) => setActivePage(page)}
                                itemClass="page-item"
                                linkClass="page-link"
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasklist;
