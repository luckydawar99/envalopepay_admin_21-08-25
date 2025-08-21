import React, { useEffect, useState } from "react";
import Header from "../Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebarr from "../Sidebar";
import axios from "axios";
import swal from "sweetalert";
import secureLocalStorage from "react-secure-storage";
import ReactPlayer from "react-player";

const Employeeticketadd = () => {
  const [departmentname, setdepartmentname] = useState("");
  const [subject, setsubject] = useState();
  const [message, setmessage] = useState();
  const [bannerimage, setbannerimage] = useState();
  const [departmentlist, setdepartmentlist] = useState();
  //   const [employeelist, setEmployeelist] = useState();
  //   const [assignType, setAssignType] = useState("");

  console.log(departmentlist);
  //   console.log(employeelist);
  const Navigate = useNavigate();
  let token = secureLocalStorage.getItem("adminidtoken");

  let adddata = () => {
    swal({
      title: "Employee Ticket added Successfully",
      text: "Employee Ticket inserted sucessfully",
      icon: "success",
      buttons: true,
    });
  };

  const addbanner = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("depName", departmentname);
    formData.append("subject", subject);
    formData.append("message", message);
    formData.append("image", bannerimage);

    let options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios
      .post(
        `${process.env.REACT_APP_API_KEY}employeeTicket/saveTicket`,
        formData,
        options
      )
      .then((res) => {
        adddata();
        setTimeout(() => {
          Navigate("/employeeticketlist");
        }, 3000);
      })
      .catch((error) => {});
  };

  //   get Team list
  useEffect(() => {
    supportdepartment();
  }, [0]);

  let supportdepartment = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}supportDepartment/getAll`, options)
      .then((res) => {
        const responseData = res?.data?.data;
        setdepartmentlist(responseData || []);
      })
      .catch((error) => {
        console.log(error);
      });
  };

 
  return (
    <div>
      {/* <Header /> */}
      <div
        className="container row"
        style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}>
        <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>

        <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
          <div className="mt-3 mb-5">
            <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
              <h2 className="h1 mb-1 text-capitalize d-flex align-items-center gap-2 mt-3 pl-3">
                Employee Ticket add
              </h2>
            </div>

            <div className="col-md-12">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0 text-capitalize">Employee Ticket </h5>
                </div>
                <div className="card-body">
                  <form
                    onSubmit={addbanner}
                    encType="multipart/form-data"
                    className="banner_form">
                    <input
                      type="hidden"
                      name="_token"
                      defaultValue="M5Ms1Z4GEx6hqRPEuULXw4EVAXN9PGreUwLBXESa"
                    />{" "}
                    <div className="row  pb-0">
                      <div className="col-md-6 pb-0">
                        <input type="hidden" id="id" name="id" />
                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Department Name
                          </label>
                          <select
                            className="form-control"
                            value={departmentname}
                            onChange={(e) => setdepartmentname(e.target.value)}>
                            <option value="" disabled>
                              Select Department Name
                            </option>
                            {
                                departmentlist?.map((item) => {
                                  return (
                                    <option key={item.id} value={item.departmentName}>
                                      {item.departmentName}
                                    </option>
                                  )
                                })
                            }
                          </select>
                        </div>
                      </div>
                      <div className="col-md-6 pb-0">
                        <div className="form-group mb-0">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Subject
                          </label>
                          <input
                            required
                            value={subject}
                            onChange={(e) => {
                              setsubject(e.target.value);
                            }}
                            className="form-control"
                            placeholder="Enter Task subject"
                          />
                        </div>
                      </div>

                    

                      {/* Task Assign Type */}
                      <div className="col-md-6 pb-0">
                        <div className="form-group mb-0">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Message
                          </label>
                          <input
                            required
                            value={message}
                            onChange={(e) => {
                              setmessage(e.target.value);
                            }}
                            className="form-control"
                            placeholder="Enter Task subject"
                          />
                        </div>
                      </div>

                      <div className="col-md-6 pb-0 d-flex flex-column justify-content-center">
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
                        </div>
                      </div>
                      <div className="col-md-6 pb-0 d-flex flex-column justify-content-center">
                        <div className="custom-file text-left">
                          <input
                            onChange={(e) => {
                              setbannerimage(e.target.files[0]);
                            }}
                            type="file"
                            name="image"
                            className="custom-file-input"
                            accept=".jpg, .png, .jpeg, .bmp, .tif, .tiff, .mp4, .mov, .wmv, .flv, .avi, .avchd|image/*"
                            required
                          />
                          <label
                            className="custom-file-label"
                            htmlFor="customFileEg1">
                            Choose File
                          </label>
                        </div>
                      </div>
                      <div className="col-12 d-flex justify-content-end flex-wrap gap-10">
                        <button type="submit" className="btn btn--primary px-4">
                          Save
                        </button>
                        <button
                          id="update"
                          className="btn btn--primary d--none text-white">
                          Update
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Employeeticketadd;
