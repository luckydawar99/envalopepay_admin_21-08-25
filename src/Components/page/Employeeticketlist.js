import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import swal from "sweetalert";
import axios from "axios";
import ClipLoader from "react-spinners/ClipLoader";
import secureLocalStorage from "react-secure-storage";
import toast, { Toaster } from "react-hot-toast";
import Pagination from "react-js-pagination";
import ReactPlayer from "react-player";

const Employeeticketlist = () => {
  let navigate = useNavigate();
  const [ticketlist, setTicketlist] = useState([]);
  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 10;
  const [isLoading, setIsLoading] = useState(false);

  let banneredit = () => {
    navigate(`/edittask`);
  };

  let token = secureLocalStorage.getItem("adminidtoken");
  // task status change
  let unblockcustomer = () => {
    swal({
      title: "Employee Ticket Status Changed",
      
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
      .get(
        `${process.env.REACT_APP_API_KEY}employeeTicket/status/${item}`,
        options
      )
      .then((res) => {
        unblockcustomer();
        employeetickitList();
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
              `${process.env.REACT_APP_API_KEY}employeeTicket/delete/${item}`,
              options
            )
            .then((res) => {
              employeetickitList();
            })
            .catch((error) => { });
        };
        deletebannerimage();
        swal("Poof! Your Employee Ticket file has been deleted!", {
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
    employeetickitList();
  }, [0]);

  let employeetickitList = () => {
    setIsLoading(true);
    let options = {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    };
    axios
      .get(`${process.env.REACT_APP_API_KEY}employeeTicket/getAllTicket`, options)
      .then((res) => {
        setTicketlist(res?.data?.data);
      })
      .catch((error) => { })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
  };

  const renderBannerData = (bannerdata, index) => {
    const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;
    return (
      <tr id={`data-${index}`}>
        <td className="pl-xl-5">{adjustedIndex}</td>
        <td>{bannerdata?.generatedId}</td>
        <td>{bannerdata?.depName}</td>
        {/* <td>{bannerdata?.name}</td> */}
        <td className="text-center">{bannerdata?.subject || "-"}</td>
        {/* <td className="text-center">{bannerdata?.memberId || "-"}</td> */}
        {/* <td>{bannerdata?.createdBy}</td> */}
        <td>{bannerdata?.createDateTime ? new Date(bannerdata?.createDateTime).toLocaleDateString() : 'N/A'}</td>
        {/* <td>{bannerdata?.priority}</td> */}
        {/* <td>{bannerdata?.assignTo}</td> */}
          <td>
          <div onClick={() => unblock(bannerdata?.ticketId)} className="text-center">
            {bannerdata?.active === true ? (
              <div className="btn btn-primary">PENDING</div>

            ) : (
              <div className="btn btn-danger">COMPLETED</div>
            )}
          </div>
        </td>

        <td>
          <div className="d-flex gap-10 justify-content-center">
            <Link
              to="/employeeTickechat"
              onClick={() => {
                secureLocalStorage.setItem("customerId", bannerdata?.ticketId);
              }}
              title="View"
              className="btn btn-outline-info btn-sm square-btn"
            >
              <i className="fa fa-eye" aria-hidden="true"></i>
            </Link>

            <Link
              onClick={() => {
                deletebanner(bannerdata?.ticketId);
              }}
              // to="/"
              // onClick={() => {
              //   secureLocalStorage.setItem("customerId", bannerdata?.ticketId);
              // }}
              title="View"
              className="btn btn-outline-danger btn-sm cursor-pointer delete"
            >
              <i className="fa fa-trash-o" aria-hidden="true" />
            </Link>

            {/* <span
              className="btn btn-outline--primary btn-sm cursor-pointer edit"
              onClick={() => {
                banneredit(
                  secureLocalStorage.setItem("banner_id", bannerdata?.ticketId)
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
            </a> */}
          </div>
        </td>
      </tr>
    );
  };

  return (
    <>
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
                  Employee Ticket List
                </h2>
              </div>
              <div className="row" id="banner-table">
                <div className="col-md-12">
                  <div className="card">
                    <div className="px-3 py-4">
                      <div className="row align-items-center">
                        <div className="col-md-4 col-lg-6 mb-2 mb-md-0">
                          <h5 className="mb-0 text-capitalize d-flex gap-2">
                            Employee Ticket
                            <span className="badge badge-soft-dark radius-50 fz-12">
                              {ticketlist?.length}
                            </span>
                          </h5>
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
                        <table
                          id="columnSearchDatatable"
                          style={{ textAlign: "left" }}
                          className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100"
                        >
                          <thead className="thead-light thead-50 text-capitalize">
                            <tr>
                              <th className="pl-xl-5">SL</th>
                              <th>Generated Id </th>
                              <th>Department Name</th>
                              {/* <th>Name</th> */}
                              <th>Subject</th>
                              {/* <th>Membetr Id</th> */}
                              {/* <th>Created By</th> */}
                              <th>Created Date</th>
                              {/* <th>Priority</th> */}
                              <th>Status</th>
                              {/* <th>Add Slide</th> */}
                              <th className="text-center">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {ticketlist
                              .slice(
                                (activePage - 1) * itemsPerPage,
                                activePage * itemsPerPage
                              )
                              .map((bannerdata, index) => {
                                return renderBannerData(bannerdata, index);
                              })}
                          </tbody>
                        </table>
                      </div>
                    )}
                    <div className="table-responsive mt-4">
                      <div className="px-4 d-flex justify-content-lg-center">
                        <div className="d-flex justify-content-center mt-4">
                          <Pagination
                            activePage={activePage}
                            itemsCountPerPage={itemsPerPage}
                            totalItemsCount={ticketlist ? ticketlist.length : 0}
                            pageRangeDisplayed={5}
                            onChange={handlePageChange}
                            itemClass="page-item"
                            linkClass="page-link"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Employeeticketlist;
