import React, { useEffect, useState } from "react";
import Header from "../Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebarr from "../Sidebar";
import axios from "axios";
import swal from "sweetalert";
import secureLocalStorage from "react-secure-storage";
import ReactPlayer from "react-player";

const AddTicketsupport = () => {
  // const [ticketId, setticketid] = useState();
  const [ticketremark, setticketremark] = useState();
  const [ticketsubject, setticketsubject] = useState();
  const [ticketRised, setTicketRised] = useState();
  const [priority, setPriority] = useState("");
  //   const [bannerimage, setbannerimage] = useState();
  const [teamlist, setTeamlist] = useState();
  const [employeelist, setEmployeelist] = useState();
  const [assignType, setAssignType] = useState("");
  const [teamid, setTeamid] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [departmentName, setDepartmentName] = useState("");
  const [employeeid, setEmployeeid] = useState("");
  const [message, setMessage] = useState("");
  const [solutiontime, setSolutiontime] = useState("");
  const [departmentList, setDepartmenlist] = useState([]);

  const Navigate = useNavigate();
  let token = secureLocalStorage.getItem("adminidtoken");
  let ticketid = secureLocalStorage.getItem("customerid");

  // console.log(ticketid, "ticketid");

  let adddata = () => {
    swal({
      title: "Ticket Add Successfully",
      text: "Ticket Add sucessfully",
      icon: "success",
      buttons: true,
    });
  };


  const addbanner = (e) => {
    e.preventDefault();
    const data = {
      ticketSubject: ticketsubject,
      message: message,
      solutionTime: solutiontime,
      ticketRemark: ticketremark,
      priority: priority,
      assignType: assignType,
      ticketRised: ticketRised,
      depId: Number(departmentId),
      depName: departmentName,
      teamId: assignType === "TEAM" ? Number(teamid) : 0,
      employeeId: assignType === "INDIVIDUAL" ? Number(employeeid) : 0,
    }
    let options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios
      .post(
        `${process.env.REACT_APP_API_KEY}add_ticket/insert`,
        data,
        options
      )
      .then((res) => {
        adddata();
        setTimeout(() => {
          Navigate("/TicketSupport");
        }, 3000);
      })
      .catch((error) => { });
  };


  useEffect(() => {
    if (assignType === "TEAM") {
      setEmployeeid("");
    } else {
      setTeamid("");
    }
  }, [assignType]);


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

        setEmployeelist(responseData || []);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // department list 
  useEffect(() => {
    getDepartmentlist();
  }, [0]);

  let getDepartmentlist = () => {

    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}employeeDepartment/getAll`, options)
      .then((res) => {
        const responseData = res?.data?.data;

        // setcount(responseData?.length || 0);
        // setcustomerlist(responseData || []);
        setDepartmenlist(responseData || []);
      })
      .catch((error) => {
        console.log(error);
      })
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
                Ticket - Add
              </h2>
            </div>

            <div className="col-md-12">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0 text-capitalize">Ticket Add</h5>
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
                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Ticket Subject
                          </label>
                          <input
                            required
                            value={ticketsubject}

                            onChange={(e) => {
                              setticketsubject(e.target.value);
                            }}
                            className="form-control"
                            placeholder="Enter Ticket Subject"
                          />
                        </div>
                      </div>
                      <div className="col-md-6 pb-0">
                        <div className="form-group ">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Ticket Message
                          </label>
                          <input
                            required
                            value={message}
                            type="text"
                            onChange={(e) => {
                              setMessage(e.target.value);
                            }}
                            className="form-control"
                            placeholder="Enter Ticket Message"
                          />
                        </div>
                      </div>
                      <div className="col-md-6 mt-2 pb-0">
                        <div className="form-group ">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Ticket Solution time
                          </label>
                          <input
                            required
                            value={solutiontime}
                            type="number"
                            onChange={(e) => {
                              setSolutiontime(e.target.value);
                            }}
                            className="form-control"
                            placeholder="Enter Ticket Solution time"
                          />
                        </div>
                      </div>
                      <div className="col-md-6 mt-2 pb-0 ">
                        <input type="hidden" id="id" name="id" />
                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Ticket Remark
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Please Enter Ticket remark here"
                            className="js-example-responsive form-control w-100"
                            value={ticketremark}
                            onChange={(e) => {
                              setticketremark(e.target.value);
                            }}></input>
                        </div>
                      </div>
                      <div className="col-md-6  pb-0 d-flex flex-column justify-content-center  mb-0">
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
                      <div className="col-md-6  pb-0 d-flex flex-column justify-content-center mb-0">
                        <div className="form-group">
                          <label
                            htmlFor="assignType"
                            className="title-color text-capitalize">
                            Ticket Assign
                          </label>
                          <select
                            className="form-control"
                            value={assignType}
                            onChange={(e) => setAssignType(e.target.value)}>
                            <option value="" disabled>Select Task Assign</option>
                            <option value="TEAM">TEAM</option>
                            <option value="INDIVIDUAL">INDIVIDUAL</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-6 pb-0 d-flex flex-column justify-content-center mb-0">
                        <div className="form-group">
                          <label
                            htmlFor="assignType"
                            className="title-color text-capitalize">
                            Ticket Rised
                          </label>
                          <select
                            className="form-control"
                            value={ticketRised}
                            onChange={(e) => setTicketRised(e.target.value)}>
                            <option value="" >Select Ticket Rised</option>
                            <option value="Employee">Employee</option>
                            <option value="User">User</option>
                          </select>
                        </div>
                      </div>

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
                                ? setTeamid(Number(e.target.value))
                                : setEmployeeid(Number(e.target.value))
                            }

                          >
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

                      <div className="col-md-6 pb-0 d-flex flex-column justify-content-center mb-0">
                        <div className="form-group">
                          <label
                            htmlFor="assignType"
                            className="title-color text-capitalize">
                            Department select
                          </label>
                          <select
                            className="form-control"
                            value={`${departmentId},${departmentName}`}
                            onChange={(e) => {
                              const [id, name] = e.target.value.split(",");
                              setDepartmentId(id);
                              setDepartmentName(name);
                            }}

                          >
                            <option value="" >Select department</option>
                            {
                              departmentList.map((item) => (
                                <option key={item?.id} value={`${item?.id},${item?.departmentName}`}>
                                  {item?.departmentName}
                                </option>
                              ))
                            }
                          </select>
                        </div>
                      </div>

                      <div className="col-12 d-flex justify-content-end flex-wrap gap-10">
                        <button type="submit" className="btn btn--primary px-4">
                          Add Ticket
                        </button>
                        <button
                          id="update"
                          className="btn btn--primary d--none text-white">
                          Add Ticket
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

export default AddTicketsupport;
