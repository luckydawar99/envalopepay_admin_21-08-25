import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import swal from "sweetalert";
import secureLocalStorage from "react-secure-storage";

const Roleedit = () => {
  const [name, setName] = useState("");
  const [discription, setDiscription] = useState("");
  const [checkedValues, setCheckedValues] = useState([]);
  const [getroledetails, setgetroledetails] = useState();
  const [checkboxOptions, setCheckboxOptions] = useState([]);
  const [accessRouteMap, setAccessRouteMap] = useState({});
 
  const generateRestrictionsObject = () => {
    const restrictions = {};
    checkedValues.forEach((key) => {
      if (accessRouteMap[key]) {
        restrictions[key] = accessRouteMap[key];
      }
    });
    return restrictions;
  };


  const navigate = useNavigate();
  const token = secureLocalStorage.getItem("adminidtoken");
  const userId = secureLocalStorage.getItem("userid");


  // accesroutes by ui 
    useEffect(() => {
    const loadAccessData = () => {
      const routes = secureLocalStorage.getItem("accessRoutes");
      if (routes) {
        try {
          const parsedRoutes = JSON.parse(routes);
          console.log("Loaded access routes:", parsedRoutes);

          const options = [];
          const routeMap = {};

          Object.entries(parsedRoutes).forEach(([key, routes]) => {
            const label = key
              .split('_')
              .map(word => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' ');

            options.push({ label, value: key });
            routeMap[key] = routes;
          });

          setCheckboxOptions(options);
          setAccessRouteMap(routeMap);
        } catch (error) {
          console.error("Error parsing access routes:", error);
        }
      }
    };

    loadAccessData();
  }, []);

  const handleCheckboxChange = (value) => {
    setCheckedValues(prev => 
      prev.includes(value) 
        ? prev.filter(v => v !== value) 
        : [...prev, value]
    );
  };

  // Role get by id 
  useEffect(() => {
    roledetailsbyid();
  }, []);
  
  const roledetailsbyid = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };
    axios
      .get(`${process.env.REACT_APP_API_KEY}employeeRole/get/${userId}`, options)
      .then((res) => {
        const roleData = res?.data?.data;
        setgetroledetails(roleData);
        setName(roleData?.name);
        setDiscription(roleData?.description);
        const accessRoutes = roleData?.accessRoutes;
        setCheckedValues(
          accessRoutes && !Array.isArray(accessRoutes)
            ? Object.keys(accessRoutes)
            : accessRoutes
        );
      })
      .catch((error) => {
        console.error("Error fetching role details:", error);
      });
  };

  const cleardata = () => {
    setName("");
    setDiscription("");
    setCheckedValues([]);
  };

  const addData = () => {
    swal({
      title: "Success!",
      text: "Role inserted successfully.",
      icon: "success",
      button: "OK",
    });
  };

  const updateRole = (e) => {
    e.preventDefault();
    const restrictions = generateRestrictionsObject();

    const payload = {
      id: userId,
      name: name,
      description: discription,
      accessRoutes: restrictions,
    };

    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    axios
      .put(`${process.env.REACT_APP_API_KEY}employeeRole/update`, payload, options)
      .then(() => {
        addData();
        navigate("/RoleList");
      })
      .catch((error) => {
        console.error("Submission error:", error);
        swal("Error", "Something went wrong!", "error");
      });
  };

  return (
    <div className="container row">
      <div className="col-lg-3 col-md-4"></div>
      <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
        <div className="mt-3 mb-5">
          <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
            <h2 className="h1 mb-1">UPDATE ROLE</h2>
          </div>

          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Role Details</h5>
            </div>
            <div className="card-body">
              <form onSubmit={updateRole}>
                <div className="row">
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>Role Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Enter Role Name"
                        className="form-control"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label>Role Description</label>
                      <input
                        type="text"
                        required
                        placeholder="Enter Role Description"
                        className="form-control"
                        value={discription}
                        onChange={(e) => setDiscription(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="title-color">
                        ALL SERVICES PERMISSION:
                      </label>
                      <div className="row mb-3">
                        {checkboxOptions.map((option, index) => (
                          <div
                            key={index}
                            className="col-md-5 col-lg-5 col-sm-12 border rounded px-2 py-3 d-flex justify-content-between mb-1"
                          >
                            <h5 className="mb-0 mt-1">{option.label}</h5>
                            <label className="checkbox mt-1">
                              <input
                                type="checkbox"
                                className="mt-1"
                                checked={checkedValues.includes(option.value)}
                                onChange={() => handleCheckboxChange(option.value)}
                              />
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="d-flex gap-3 justify-content-end">
                    <button
                      type="button"
                      onClick={cleardata}
                      className="btn btn-secondary px-5"
                    >
                      Reset
                    </button>
                    <button type="submit" className="btn btn--primary px-4">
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
  );
};

export default Roleedit;
