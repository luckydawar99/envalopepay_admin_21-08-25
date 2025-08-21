import React, { useEffect, useState } from "react";
import Header from "../Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebarr from "../Sidebar";
import axios from "axios";
import swal from "sweetalert";
import secureLocalStorage from "react-secure-storage";
import Select from "react-select";
import { set } from "rsuite/esm/internals/utils/date";

const Teamedit = () => {
  const [teamId, setTeamId] = useState(null);
  const [employeelist, setemployeelist] = useState([]);
  const [departmentlist, setdepartmentlist] = useState([]);
  const [teamdiscription, setteamdiscription] = useState({});
  const [memberdiscription, setmemberdiscription] = useState({});

  // 
  const [teamname, setTeamname] = useState("");
  const [discription, setDiscription] = useState("");

  const [departmentid, setDepartmentid] = useState(null);
  const [teamleadid, setteamleadid] = useState(null);
  const [employeeid, setemployeeid] = useState([]);
  const Navigate = useNavigate();

  let token = secureLocalStorage.getItem("adminidtoken");

  console.log("teamId", teamId);

  let adddata = () => {
    swal({
      title: "Team Updated Successfully",
      text: "Team Updated  sucessfully",
      icon: "success",
      buttons: true,
    });
  };

  const addbanner = (e) => {
    e.preventDefault();

    const data = {
      id : teamId,
      teamName: teamname,
      teamDescription: discription,
      departmentId: departmentid,
      teamLeadId: teamleadid,
      employeeIds: employeeid,
    };

    let options = {
      headers: {
        Authorization: `Bearer ${token}`,
       'Content-Type': 'application/json'

      },
    };
    axios
      .put(`${process.env.REACT_APP_API_KEY}team/update`,data, options)
      .then((res) => {
        adddata();
        setTimeout(() => {
          Navigate("/TeamList");
        }, 3000);
      })
      .catch((error) => { });
  };
  // get employee and department
  //  employee list
  useEffect(() => {
    getemployee();
  }, [0]);

  let getemployee = () => {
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
        setemployeelist(responseData || []);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  //   department list
  useEffect(() => {
    getdepartment();
  }, [0]);

  let getdepartment = () => {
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
        setdepartmentlist(responseData || []);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    const idFromStorage = secureLocalStorage.getItem("teamid");
    if (idFromStorage) {
      setTeamId(idFromStorage);
    }
  }, []);

  useEffect(() => {
    if (!teamId) return;
    getteamdiscription();
  }, [teamId]);

  let getteamdiscription = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}team/get/${teamId}`, options)
      .then((res) => {
        const responseData = res?.data?.data;
        setteamdiscription(responseData || {});
        setTeamname(responseData?.teamName || "");
        setDiscription(
          responseData?.teamDescription || "")
        setDepartmentid(
          responseData?.employeeDepartment?.id || null
        );
        setteamleadid(
          responseData?.teamLead?.id || null
        );
      })
      .catch((error) => {
        console.log(error);
      });
  };
  // employeget member
  useEffect(() => {
    if (!teamId) return;
    getmemberdiscription();
  }, [teamId]);

  let getmemberdiscription = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}team/getMember/${teamId}`, options)
      .then((res) => {
        const responseData = res?.data?.data;
        setmemberdiscription(responseData || {});
        const selectedIds = responseData.map((member) => member.id);
        setemployeeid(selectedIds);
      })
      .catch((error) => {
        console.log(error);
      });
  };


  console.log("teamdiscription", teamdiscription);

  const options = employeelist.map((emp) => ({
    value: emp.id,
    label: emp.name,
  }));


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
                Update-Team
              </h2>
            </div>

            <div className="col-md-12">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0 text-capitalize">Team Details</h5>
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
                    <div className="row ">
                      <div className="col-md-6">
                        <input type="hidden" id="id" name="id" />

                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Team Name
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Please Enter Team Name"
                            className="js-example-responsive form-control w-100"
                            value={teamname}
                            onChange={(e) => {
                              setTeamname(e.target.value);
                            }}></input>
                        </div>
                      </div>
                      <div className="col-md-6 d-flex flex-column justify-content-center">
                        <div className="form-group">
                          <label
                            htmlFor="department"
                            className="title-color text-capitalize">
                            Department
                          </label>
                          <select
                            id="department"
                            required
                            className="js-example-responsive form-control w-100"
                            value={departmentid}
                            onChange={(e) => setDepartmentid(e.target.value)}>
                            <option value="" >
                              Please select a department
                            </option>

                            {departmentlist.map((dept, ind) => (
                              <option key={ind} value={dept.id}>
                                {dept.departmentName}
                              </option>
                            ))}
                          </select>

                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Team Discription
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Please Enter Team  Discription"
                            className="js-example-responsive form-control w-100"
                            value={discription}
                            onChange={(e) => {
                              setDiscription(e.target.value);
                            }}></input>
                        </div>
                      </div>

                      <div className="col-md-6 d-flex flex-column justify-content-center">
                        <div className="form-group">
                          <label
                            htmlFor="department"
                            className="title-color text-capitalize">
                            Team Lead Selection
                          </label>
                          <select
                            id="department"
                            required
                            className="js-example-responsive form-control w-100"
                            value={teamleadid}
                            onChange={(e) => setteamleadid(e.target.value)}>
                            <option value="" >
                              Please select a Team Lead
                            </option>

                            {employeelist.map((emp, index) => (
                              <option key={index} value={emp.id}>
                                {emp.name}
                              </option>
                            ))}
                          </select>

                        </div>
                      </div>

                      <div className="col-md-6 d-flex flex-column justify-content-center">
                        <div className="form-group">
                          <label
                            htmlFor="department"
                            className="title-color text-capitalize">
                            Member Selection
                          </label>
                          <Select
                            isMulti
                            name="employees"
                            options={options}
                            className="basic-multi-select"
                            classNamePrefix="select"
                            value={options.filter((opt) => employeeid.includes(opt.value))} 
                            onChange={(selectedOptions) => {
                              const selectedIds = selectedOptions.map((option) => option.value);
                              setemployeeid(selectedIds); 
                            }}
                          />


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

export default Teamedit;
