import React, { useEffect, useState } from "react";
import Header from "../Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebarr from "../Sidebar";
import axios from "axios";
import swal from "sweetalert";
import secureLocalStorage from "react-secure-storage";
import ReactPlayer from "react-player";

const Employeeedit = () => {
  const [rolelist, setrolelist] = useState([]);
  const [departmentlist, setdepartmentlist] = useState([]);
  const [departmentid, setDepartmentid] = useState();
  const [roleid, setRoleid] = useState("");
  // 
  const [employeeName, setEmployeeName] = useState("")
  const [employeeEmail, setEmployeeEmail] = useState("")
  const [employeeMobile, setEmployeeMobile] = useState("")
  const [employeepassword, setEmployeePassword] = useState("")
  const [bannerimage, setbannerimage] = useState();

  // const [banner_url, setbanner_url] = useState();
  const [checkboxOptions, setCheckboxOptions] = useState([]);
  const [checkedAccessRoutes, setCheckedAccessRoutes] = useState([]);
  const [checkedPermissions, setCheckedPermissions] = useState([]);
  const [selectedPermissionIds, setSelectedPermissionIds] = useState([]);
  // employee details
  const [Employeedetails, setEmployeedetails] = useState()

  const Navigate = useNavigate();
  let token = secureLocalStorage.getItem("adminidtoken");
  let employeeId = secureLocalStorage.getItem("customerid");
  console.log("bannerimage", bannerimage)

  useEffect(() => {
    if (roleid) {
      getPermissionlist(roleid);
    }
  }, [roleid]);

  const getPermissionlist = (id) => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}routPermission/getByRoleId/${id}`, options)
      .then((res) => {
        const responseData = res?.data?.data || [];
        setCheckboxOptions(responseData);

        const accessRoutes = responseData.map((item) => item.accessRoutName);
        setCheckedAccessRoutes(accessRoutes);

        const permissions = responseData
          .flatMap((item) => item.routPermissions.map((perm) => perm.id));
        setCheckedPermissions(permissions);
      })
      .catch((error) => {
        console.error("Permission fetch error:", error);
      });
  };

  const handleAccessRouteChange = (routeName) => {
    setCheckedAccessRoutes((prev) =>
      prev.includes(routeName)
        ? prev.filter((name) => name !== routeName)
        : [...prev, routeName]
    );
  };

  const handlePermissionChange = (permissionId) => {
    const isChecked = selectedPermissionIds.includes(permissionId);

    if (isChecked) {
      setSelectedPermissionIds(prevState =>
        prevState.filter(id => id !== permissionId)
      );
    } else {
      setSelectedPermissionIds(prevState => [...prevState, permissionId]);
    }
  };
  useEffect(() => {
    getrolelist();
  }, []);

  let getrolelist = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios
      .get(`${process.env.REACT_APP_API_KEY}employeeRole/getAll`, options)
      .then((res) => {
        const responseData = res?.data?.data;
        setrolelist(responseData || []);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  // get department list
  useEffect(() => {
    getdepartmentlist();
  }, []);

  let getdepartmentlist = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        // "Content-Type": "application/json",
      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}team/getAll`, options)
      .then((res) => {
        const responseData = res?.data?.data;

        setdepartmentlist(responseData || []);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  //   Employee Details
  useEffect(() => {
    employeedetails();
  }, []);

  let employeedetails = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        // "Content-Type": "application/json",
      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}employee/get/${employeeId}`, options)
      .then((res) => {
        const responseData = res?.data?.data;
        setEmployeedetails(responseData);
        setEmployeeName(responseData?.name)
        setEmployeeEmail(responseData?.email)
        setEmployeeMobile(responseData?.mobile)
        setEmployeePassword(responseData?.password)
        setbannerimage(responseData?.profileImageUrl)
        setRoleid(responseData?.employeeRole?.id)
        setDepartmentid(responseData?.employeeTeamList[0]?.id)
      })
      .catch((error) => {
        console.log(error);
      });
  };

  let adddata = () => {
    swal({
      title: "Employee update Successfully",
      text: "Employee update sucessfully",
      icon: "success",
      buttons: true,
    });
  };

  const updateEmployee = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("employeeId", employeeId);
    formData.append("name", employeeName);
    formData.append("email", employeeEmail);
    formData.append("password", employeepassword);
    formData.append("mobile", employeeMobile);
    formData.append("profileImage", bannerimage);
    formData.append("employeeRoleId", roleid);
    formData.append("permissionIds", selectedPermissionIds);
    formData.append("teamIds", departmentid);

    let options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios
      .put(
        `${process.env.REACT_APP_API_KEY}employee/update`,
        formData,
        options
      )
      .then((res) => {
        adddata();
        setTimeout(() => {
          Navigate("/EmployeeList");
        }, 3000);
      })
      .catch((error) => { });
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
                Update-Employee
              </h2>
            </div>

            <div className="col-md-12">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0 text-capitalize">Employee Details</h5>
                </div>
                <div className="card-body">
                  <form
                    onSubmit={updateEmployee}
                    encType="multipart/form-data"
                    className="banner_form">
                    <input
                      type="hidden"
                      name="_token"
                      defaultValue="M5Ms1Z4GEx6hqRPEuULXw4EVAXN9PGreUwLBXESa"
                    />{" "}
                    <div className="row ">
                      <div className="col-md-6">
                        <div className="form-group">
                          <label htmlFor="employeeName" className="title-color text-capitalize">
                            Employee Name
                          </label>
                          <input
                            type="text"
                            id="employeeName"
                            className="form-control"
                            placeholder="Enter employee name"
                            value={employeeName}
                            onChange={(e) => setEmployeeName(e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-group">
                          <label htmlFor="employeeEmail" className="title-color text-capitalize">
                            Employee Email
                          </label>
                          <input
                            type="text"
                            id="employeeName"
                            className="form-control"
                            placeholder="Enter employee email"
                            value={employeeEmail}
                            onChange={(e) => setEmployeeEmail(e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="form-group">
                          <label htmlFor="employeePassword" className="title-color text-capitalize">
                            Employee Password
                          </label>
                          <input
                            type="text"
                            id="employeeName"
                            className="form-control"
                            placeholder="Enter employee password"
                            value={employeepassword}
                            onChange={(e) => setEmployeePassword(e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-group">
                          <label htmlFor="employeeEmail" className="title-color text-capitalize">
                            Employee Mobile
                          </label>
                          <input
                            type="text"
                            id="employeeName"
                            className="form-control"
                            placeholder="Enter employee Mobile"
                            value={employeeMobile}
                            onChange={(e) => setEmployeeMobile(e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <input type="hidden" id="id" name="id" />
                        <div className="form-group">
                          <label htmlFor="role" className="title-color text-capitalize">
                            Employee Role Assignment
                          </label>
                          <select
                            required
                            className="js-example-responsive form-control w-100"
                            value={roleid}
                            onChange={(e) => setRoleid(e.target.value)}
                          >
                            <option value="" disabled>
                              Select a role
                            </option>
                            {rolelist.map((role, ind) => (
                              <option key={ind} value={role.id}>
                                {role.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="form-group mb-3">
                          <label
                            htmlFor="department"
                            className="title-color text-capitalize">
                            Employee Department/Team Assignment
                          </label>
                          <select
                            required
                            className="form-control"
                            value={departmentid}
                            onChange={(e) => setDepartmentid(e.target.value)}>
                            <option value="" >
                              Select a department or team
                            </option>
                            {departmentlist.map((department, ind) => (
                              <option key={ind} value={department?.id}>
                                {department?.teamName}
                              </option>
                            ))}
                          </select>
                        </div>


                      </div>
                      <div className="col-md-6">
                        <div className="form-group">
                          <center>
                            {bannerimage instanceof File ? (
                              <img
                                src={URL.createObjectURL(bannerimage)}
                                alt="User Avatar"
                                className="upload-img-view"
                              />
                            ) : bannerimage ? (
                              <img
                                src={
                                  `${process.env.REACT_APP_IMG_URL}` +
                                 bannerimage
                                }
                                alt="User Avatar"
                                className="upload-img-view"

                              />

                            ) : (
                              <img
                                className="upload-img-view"
                                src="./images.png"
                                alt="Default Profile"
                              />
                            )}
                          </center>
                        </div>
                        <div className="custom-file text-left  mb-3">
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
                      <div className="container mt-4">
                        <div className="col-md-12">
                          <div className="form-group">
                            <label className="title-color font-weight-bold" style={{ fontSize: "1rem" }}>
                              Selected Routes: {checkedAccessRoutes.join(", ").toUpperCase()}
                            </label>

                            <div className="row">
                              {checkboxOptions.map((route, index) => (
                                <div key={index} className="col-md-4 col-lg-4 col-sm-12 mb-4">
                                  <div className="border rounded p-3 h-100 d-flex flex-column shadow-sm">

                                    {/* Route Name + Checkbox */}
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                      <h5 className="mb-0 text-capitalize" style={{ fontSize: "1rem" }}>
                                        {route.accessRoutName.replace(/_/g, " ")}
                                      </h5>
                                      <label className="custom-checkbox mb-0">
                                        <input
                                          type="checkbox"
                                          checked={checkedAccessRoutes.includes(route.accessRoutName)}
                                          onChange={() => handleAccessRouteChange(route.accessRoutName)}
                                        />
                                        <span className="checkmark"></span>
                                      </label>
                                    </div>

                                    {/* Permissions inside with scroll */}
                                    <div
                                      className="row"
                                      style={{
                                        maxHeight: "160px",
                                        overflowY: "auto",
                                        overflowX: "hidden",
                                        padding: "5px",
                                        borderTop: "1px solid #ddd",
                                        marginTop: "10px",
                                      }}
                                    >
                                      {route.routPermissions.map((permission) => (
                                        <div
                                          key={permission.id}
                                          className="col-6 col-md-6 col-lg-6 col-xl-6 mb-2"
                                          style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            padding: "4px 6px",
                                            borderRadius: "5px",
                                            background: "#f9f9f9",
                                            marginBottom: "6px",
                                          }}
                                        >
                                          <span style={{ fontSize: "0.85rem" }}>{permission.permissionName}</span>
                                          <label className="custom-checkbox mb-0 ml-2">
                                            <input
                                              type="checkbox"
                                              checked={selectedPermissionIds.includes(permission.id)} // Check if the permissionId is selected
                                              onChange={() => handlePermissionChange(permission.id)} // Handle click on checkbox
                                            />
                                            <span className="checkmark"></span>
                                          </label>
                                        </div>
                                      ))}
                                    </div>

                                  </div>
                                </div>
                              ))}
                            </div>

                          </div>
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

export default Employeeedit;
