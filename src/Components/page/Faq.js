import React, { useEffect, useState } from "react";
import axios from "axios";
import secureLocalStorage from "react-secure-storage";
import { Link } from "react-router-dom";
import Pagination from "react-js-pagination";
import { Modal, Box, Button, Typography } from "@mui/material";
import toast, { Toaster } from "react-hot-toast";
import swal from "sweetalert";
import ClipLoader from "react-spinners/ClipLoader";

const Faq = () => {
  const [faqData, setFaqData] = useState([]);
  const [updatedFaqData, setUpdatedFaqData] = useState([]);
  const token = secureLocalStorage.getItem("adminidtoken");
  const [title, setTitle] = useState("");
  const [titleupdate, setTitleupdate] = useState("");
  const [text, setText] = useState("");
  const [textupdate, setTextupdate] = useState("");
  const [count, setcount] = useState();
  const [idd, setId] = useState();
  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 10;
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // console.log(faqData)

  const submitForm = (e) => {
    e.preventDefault();
    const data = {
      question: title,
      answer: text
    }
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      }
    };
    axios.post(`${process.env.REACT_APP_API_KEY}faq/insert`, data, options)
      .then((res) => {
        toast.success(res?.message || "ADD successful!")
        console.log(res)
        fetchFaqData();
      }).catch((error) => {
        console.log(error)
      })
    setText("");
    setTitle("");
  }

  const submitFormupdate = (e) => {
    e.preventDefault();
    const data = {
      id: idd,
      question: titleupdate,
      answer: textupdate
    }
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      }
    };
    axios.put(`${process.env.REACT_APP_API_KEY}faq/update`, data, options)
      .then((res) => {
        console.log(res)
        toast.success(res?.message || "Update successful!")
        fetchFaqData();
        handleClose();
      }).catch((error) => {
        console.log(error)
      })

  }
  useEffect(() => {
    fetchFaqData();
  }, [0]);

  const fetchFaqData = () => {
    setIsLoading(true);

    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      }
    };
    axios
      .get(`${process.env.REACT_APP_API_KEY}faq/getAll`, options)
      .then((res) => {
        setcount(res?.data?.data?.length);
        setFaqData(res.data.data);
        // console.log(res)
        setUpdatedFaqData(res.data.data.map((faq) => ({ ...faq })));
      })
      .catch((error) => {
        console.log(error)
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleInputChange = (index, event) => {
    const { name, value } = event.target;
    const updatedFaqs = [...updatedFaqData];
    updatedFaqs[index][name] = value;
    setUpdatedFaqData(updatedFaqs);
  };

  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
  };

  // model open
  const handleUpdate = (id) => {
    setId(id)
    const data = faqData.filter((faq) => faq.id === id);
    console.log(data)
    setTitleupdate(data[0]?.question);
    setTextupdate(data[0]?.answer);
    handleOpen();

  }

  // delete faq 
  const deleteFaq = (id) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this record!",
      icon: "warning",
      buttons: ["Cancel", "Delete"],
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        axios
          .delete(`${process.env.REACT_APP_API_KEY}faq/delete/${id}`, {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          })
          .then((res) => {
            toast.success(res?.data?.message || "Delete successful!");
            fetchFaqData();
          })
          .catch((error) => {
            console.error(error);
            toast.error("Failed to delete record!");
          });
      }
    });
  };


  const renderCustomerData = (customer, index) => {
    const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;

    return (
      <tr key={index}>
        <td>{adjustedIndex}</td>
        <td>{customer?.question ? customer.question.slice(0, 15) : "N/A"}</td>
        <td>{customer?.answer ? customer.answer.slice(0, 15) : "N/A"}</td>

        {/* <td>{customer?.updatedAt ? new Date(customer.updatedAt).toLocaleString() : "N/A"}</td> */}
        <td className="d-flex gap-2 ">

          <Link
            to="#"
            onClick={() => handleUpdate(customer?.id)}

            title="View"
            className="btn btn-outline-info btn-sm square-btn"
          >
            <i class="fa fa-edit" aria-hidden="true"></i>
          </Link>

          <Link
            to="#"
            onClick={() => deleteFaq(customer?.id)}
            title="View"
            className="btn btn-outline-danger btn-sm square-btn"
          >
            <i class="fa fa-trash" aria-hidden="true"></i>
          </Link>
        </td>
      </tr>
    );
  };
  return (
    <div>
      <Toaster />
      <div className="container row">
        <div className="col-lg-3 col-md-4"></div>

        <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
          <div className="mt-3 mb-5">
            <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
              <h2 className="h1 mb-1 text-capitalize d-flex align-items-center gap-2">
                <img
                  width={20}
                  src="https://6valley.6amtech.com/public/assets/back-end/img/banner.png"
                  alt=""
                />
                Faq
              </h2>
            </div>
            <div className="row mb-0">

              <div className="col-md-12">
                <div>
                  <form className="card" onSubmit={submitForm}>
                    <div className="card-body">
                      <div className="form-group">
                        <div className="row">
                          <div className="col-md-12 col-lg-12 col-xxl-12 col-lx-12">
                            <div className="form-group mb-3">
                              <label
                                htmlFor="name"
                                className="title-color text-capitalize"
                              >
                                Title
                              </label>
                              <input required placeholder="Enter Title"
                                type="text"
                                className="form-control"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                              />
                            </div>
                          </div>

                          <div className="col-md-12 col-lg-12 col-xxl-12 col-lx-12">
                            <div className="form-group mb-3">
                              <label
                                htmlFor="name"
                                className="title-color text-capitalize"
                              >
                                Description
                              </label>
                              <textarea placeholder="Enter Description here..."
                                type="text" required
                                className="form-control"
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                              />
                            </div>
                          </div>

                          <div className="col-md-4">
                            <div className="form-group mb-3">
                              <button
                                type="submit"
                                className="btn btn--primary"
                              >
                                Add
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
                <div className="card mt-3">
                  <div className="card-header text-capitalize gap-2">
                    <h4 className="mb-0 text-nowrap ">
                      Faq List
                      <span className="badge badge-soft-dark radius-50 fz-12 ml-1">
                        {count}
                      </span>
                    </h4>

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
                    {
                      faqData.length > 0 ? (
                        <table
                          id="datatable"
                          className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table text-left"
                        >
                          <thead className="thead-light thead-50 text-capitalize">
                            <tr>
                              <th>SL</th>
                              <th>Question</th>
                              <th>Answer</th>
                              <th >Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {faqData
                              .slice(
                                (activePage - 1) * itemsPerPage,
                                activePage * itemsPerPage
                              )
                              .map((customer, index) =>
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
                      )
                    }

                    <div className="d-flex justify-content-center mt-4">
                      {faqData.length > itemsPerPage && (
                        <Pagination
                          activePage={activePage}
                          itemsCountPerPage={itemsPerPage}
                          totalItemsCount={faqData.length}
                          pageRangeDisplayed={5}
                          onChange={handlePageChange}
                          itemClass="page-item"
                          linkClass="page-link"
                        />
                      )}
                    </div>
                  </div>
                   )}
                </div>


              </div>
              <div>

                {/* modal */}
                <Modal open={open} onClose={handleClose}>
                  <Box
                    sx={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      width: 400,
                      bgcolor: "background.paper",
                      boxShadow: 24,
                      p: 4,
                      borderRadius: 2,
                    }}
                  >
                    <div>
                      <form className="card" onSubmit={submitFormupdate}>
                        <div className="card-body">
                          <div className="form-group">
                            <div className="row">
                              <div className="col-md-12 col-lg-12 col-xxl-12 col-lx-12">
                                <div className="form-group mb-3">
                                  <label
                                    htmlFor="name"
                                    className="title-color text-capitalize"
                                  >
                                    Title
                                  </label>
                                  <input required placeholder="Enter Title"
                                    type="text"
                                    className="form-control"
                                    value={titleupdate}
                                    onChange={(e) => setTitleupdate(e.target.value)}
                                  />
                                </div>
                              </div>

                              <div className="col-md-12 col-lg-12 col-xxl-12 col-lx-12">
                                <div className="form-group mb-3">
                                  <label
                                    htmlFor="name"
                                    className="title-color text-capitalize"
                                  >
                                    Description
                                  </label>
                                  <textarea placeholder="Enter Description here..."
                                    type="text" required
                                    className="form-control"
                                    value={textupdate}
                                    onChange={(e) => setTextupdate(e.target.value)}
                                  />
                                </div>
                              </div>

                              <div className="col-md-4">
                                <div className="form-group mb-3">
                                  <button
                                    type="submit"
                                    className="btn btn--primary"
                                  >
                                    Update
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </form>
                    </div>
                    {/* <Button variant="contained" color="error" onClick={handleClose} sx={{ mt: 2 }}>
                      Close
                    </Button> */}
                  </Box>
                </Modal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;