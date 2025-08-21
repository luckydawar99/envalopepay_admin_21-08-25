import React, { useEffect, useState } from "react";
import Header from "../Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebarr from "../Sidebar";
import axios from "axios";
import swal from "sweetalert";
import secureLocalStorage from "react-secure-storage";
import ReactPlayer from "react-player";

const Addtask = () => {
  const [title, settitle] = useState();
  const [discription, setdiscription] = useState();
  const [priority, setPriority] = useState("");
  const [bannerimage, setbannerimage] = useState();
  const [teamlist, setTeamlist] = useState();
  const [employeelist, setEmployeelist] = useState();
  const [assignType, setAssignType] = useState("");
  const [teamid, setTeamid] = useState("");
  const [employeeid, setEmployeeid] = useState("");
  const [dueDate, setDueDate] = useState("");
  console.log(teamlist);
  console.log(employeelist);
  const Navigate = useNavigate();
  let token = secureLocalStorage.getItem("adminidtoken");

  let adddata = () => {
    swal({
      title: "Task added Successfully",
      text: "Task inserted sucessfully",
      icon: "success",
      buttons: true,
    });
  };

  const addbanner = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", discription);
    formData.append("priority", priority);
    formData.append("assignTo", assignType);
    formData.append("dueDate", dueDate);
    formData.append("teamId", teamid || 0);
    formData.append("employeeId", employeeid || 0);
    formData.append("attachment_url", bannerimage);

    let options = {
      headers: {
        Authorization: `Bearer ${token}`,

      },
    };
    axios
      .post(
        `${process.env.REACT_APP_API_KEY}task/insert`,
        formData,
        options
      )
      .then((res) => {
        adddata();
        setTimeout(() => {
          Navigate("/TaskList");
        }, 3000);
      })
      .catch((error) => { });
  };

  //   get Team list
  useEffect(() => {
    getTeamlist();
  }, [0]);

  let getTeamlist = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}team/getAll`, options)
      .then((res) => {
        const responseData = res?.data?.data;

        // setcount(responseData?.length || 0);
        // setcustomerlist(responseData || []);
        setTeamlist(responseData || []);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // get employee list
  useEffect(() => {
    getEmployeelist();
  }, [0]);

  let getEmployeelist = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}employee/getAll`, options)
      .then((res) => {
        const responseData = res?.data?.data;

        // setcount(responseData?.length || 0);
        // setcustomerlist(responseData || []);
        setEmployeelist(responseData || []);
      })
      .catch((error) => {
        console.log(error);
      });
  };

 const handleDateChange = (e) => {
    const inputDate = e.target.value; // "2025-08-15"
    if (inputDate) {
      const [year, month, day] = inputDate.split("-");
      const formattedDate = `${day}-${month}-${year}`; // "15-08-2025"
      setDueDate(formattedDate);
    }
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
                Add-Task
              </h2>
            </div>

            <div className="col-md-12">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0 text-capitalize">Task Details</h5>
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
                            Task title
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Please Enter Task Title here"
                            className="js-example-responsive form-control w-100"
                            value={title}
                            onChange={(e) => {
                              settitle(e.target.value);
                            }}></input>
                        </div>
                      </div>
                      <div className="col-md-6 pb-0">
                        <div className="form-group mb-0">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Task Description
                          </label>
                          <input
                            required
                            value={discription}
                            onChange={(e) => {
                              setdiscription(e.target.value);
                            }}
                            className="form-control"
                            placeholder="Enter Task Description"
                          />
                        </div>
                      </div>

                      <div className="col-md-6 pb-0 d-flex flex-column justify-content-center mb-0">
                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Priority
                          </label>
                          <select
                            className="form-control"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}>
                            <option value="" disabled>
                              Select priority
                            </option>                         
                               <option value="LOW">LOW</option>
                            <option value="HIGH">HIGH</option>
                            <option value="MEDIUM">MEDIUM</option>
                            <option value="CRITICAL">CRITICAL</option>
                          </select>
                        </div>
                      </div>

                      {/* Task Assign Type */}
                      <div className="col-md-6 pb-0 d-flex flex-column justify-content-center mb-0">
                        <div className="form-group">
                          <label
                            htmlFor="assignType"
                            className="title-color text-capitalize">
                            Task Assign Type
                          </label>
                          <select
                            className="form-control"
                            value={assignType}
                            onChange={(e) => setAssignType(e.target.value)}>
                            <option value="" >Select Task Type</option>
                            <option value="TEAM">TEAM</option>
                            <option value="INDIVIDUAL">INDIVIDUAL</option>
                          </select>
                        </div>
                      </div>

                      {/* Task Id - show team or employee list based on selection */}
                      <div className="col-md-6 pb-0 d-flex flex-column justify-content-center mb-0">
                        <div className="form-group">
                          <label
                            htmlFor="taskId"
                            className="title-color text-capitalize">
                            {assignType === "TEAM" ? "Team" : "Employee"} List
                          </label>
                          <select
                            className="form-control"
                            value={assignType === "TEAM" ? teamid : employeeid}
                            onChange={(e) =>
                              assignType === "TEAM"
                                ? setTeamid(e.target.value)
                                : setEmployeeid(e.target.value)
                            }>
                            <option disabled value="">
                              Select{" "}
                              {assignType === "TEAM" ? "Team" : "Employee"} List
                            </option>
                            {(assignType === "TEAM"
                              ? teamlist
                              : employeelist
                            )?.map((item) => (
                              <option key={item?.id} value={item?.id}>
                                {assignType === "TEAM"
                                  ? item?.teamName
                                  : item?.name}
                              </option>
                            ))}
                          </select>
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
                            htmlFor="customFileEg1"
                          >
                            Choose File
                          </label>
                        </div>
                      </div>
                       <div className="col-md-6 pb-0 d-flex flex-column justify-content-center">
                        <div className="form-group text-left">
      <label htmlFor="dueDate">Due Date</label>
      <input
        id="dueDate"
        type="date"
        name="dueDate"
        className="form-control"
        required
        onChange={handleDateChange}
      />

      {/* Show formatted date below */}
      {dueDate && (
        <p className="mt-2 text-success">
          Selected Date: <strong>{dueDate}</strong>
        </p>
      )}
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

export default Addtask;
