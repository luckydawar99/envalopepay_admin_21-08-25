import React, { useEffect, useState } from "react";
import Header from "../Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebarr from "../Sidebar";
import axios from "axios";
import swal from "sweetalert";
import secureLocalStorage from "react-secure-storage";
import ReactPlayer from "react-player";

const Edittask = () => {
    const [dueDate, setDueDate] = useState("");
  
  const [taskdetail, settaskDetails] = useState();
  const [title, settitle] = useState();
  const [discription, setdiscription] = useState();
  const [priority, setPriority] = useState("");
  const [bannerimage, setbannerimage] = useState(null);
  const [teamlist, setTeamlist] = useState();
  const [employeelist, setEmployeelist] = useState();
  const [assignType, setAssignType] = useState("");
  const [teamid, setTeamid] = useState("");
  const [employeeid, setEmployeeid] = useState("");

  const Navigate = useNavigate();
  let token = secureLocalStorage.getItem("adminidtoken");
  let taskid = secureLocalStorage.getItem("banner_id");

  useEffect(() => {
    taskDetails();
  }, []);

  let taskDetails = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}task/get/${taskid}`, options)
      .then((res) => {
        const responseData = res?.data?.data;
        settaskDetails(responseData || []);
        settitle(responseData?.title);
        setdiscription(responseData?.description);
        setPriority(responseData?.priority);
        setAssignType(responseData?.assignTo);
        setEmployeeid(responseData?.employeeId);
        setDueDate(responseData?.dueDate);
        setTeamid(responseData?.teamId);
        setbannerimage(responseData?.attachmentUrl);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  let adddata = () => {
    swal({
      title: "Task Update Successfully",
      text: "Task Update sucessfully",
      icon: "success",
      buttons: true,
    });
  };

  const addbanner = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("id", taskid);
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
      .put(`${process.env.REACT_APP_API_KEY}task/update`, formData, options)
      .then((res) => {
        adddata();
        setTimeout(() => {
          Navigate("/TaskList");
        }, 3000);
      })
      .catch((error) => { });
  };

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
      <div
        className="container row"
        style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}>
        <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>

        <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
          <div className="mt-3 mb-5">
            <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
              <h2 className="h1 mb-1 text-capitalize d-flex align-items-center gap-2 mt-3 pl-3">
                Update-Task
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
                              bannerimage instanceof File ? (
                                // If file selected from input
                                /\.(mp4|mov|wmv|flv|avi|avchd)$/i.test(
                                  bannerimage.name
                                ) ? (
                                  <ReactPlayer
                                    controls
                                    className="upload-img-view"
                                    url={URL.createObjectURL(bannerimage)}
                                  />
                                ) : (
                                  <img
                                    className="upload-img-view"
                                    src={URL.createObjectURL(bannerimage)}
                                    alt="Banner preview"
                                  />
                                )
                              ) : // If string from API
                                bannerimage.trim() !== "" ? (
                                  /\.(mp4|mov|wmv|flv|avi|avchd)$/i.test(
                                    bannerimage
                                  ) ? (
                                    <ReactPlayer
                                      controls
                                      height={100}
                                      width={150}
                                      url={`${process.env.REACT_APP_IMG_URL}${bannerimage}`}
                                    />
                                  ) : (
                                    <img
                                      className="upload-img-view"
                                      width={64}
                                      src={`${process.env.REACT_APP_IMG_URL}${bannerimage}`}
                                      alt="Banner image"
                                    />
                                  )
                                ) : (
                                  <img
                                    className="upload-img-view"
                                    width={64}
                                    src="./images.png"
                                    alt="Default banner"
                                  />
                                )
                            ) : (
                              <img
                                className="upload-img-view"
                                width={64}
                                src="./images.png"
                                alt="Default banner"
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
                          // required
                          />
                          <label
                            className="custom-file-label"
                            htmlFor="customFileEg1">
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
                            value={dueDate}
                            className="form-control"
                            required
                            onChange={handleDateChange}
                          />
                        </div>
                      </div>
                      <div className="col-12 d-flex justify-content-end flex-wrap gap-10">
                        <button type="submit" className="btn btn--primary px-4">
                          Update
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

export default Edittask;
