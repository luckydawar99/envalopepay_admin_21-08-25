import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import swal from "sweetalert";
import secureLocalStorage from "react-secure-storage";

const Addrole = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [checkedValues, setCheckedValues] = useState([]);
  const [checkboxOptions, setCheckboxOptions] = useState([]);
  const [accessRouteMap, setAccessRouteMap] = useState({});

  const navigate = useNavigate();
  const token = secureLocalStorage.getItem("adminidtoken");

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

  const clearForm = () => {
    setName("");
    setDescription("");
    setCheckedValues([]);
  };

  const showSuccess = () => {
    swal({
      title: "Success!",
      text: "Role created successfully!",
      icon: "success",
      button: "OK",
    });
  };

  const createRole = async (e) => {
    e.preventDefault();
    const accessRoutes = {};
    checkedValues.forEach(key => {
      if (accessRouteMap[key]) {
        accessRoutes[key] = accessRouteMap[key];
      }
    });

    const payload = {
      name,
      description,
      accessRoutes: JSON.parse(JSON.stringify(accessRoutes)) 
    };


    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_KEY}employeeRole/insert`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          }
        }
      );

      console.log("Server response:", response.data);
      showSuccess();
      navigate("/RoleList");
    } catch (error) {
      console.error("Error creating role:", {
        message: error.message,
        response: error.response?.data,
        config: error.config
      });
      swal("Error", error.response?.data?.message || "Failed to create role", "error");
    }
  };

  return (
    <div className="container row">
      <div className="col-lg-3 col-md-4"></div>
      <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
        <div className="mt-3 mb-5">
          <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
            <h2 className="h1 mb-1">Add Role</h2>
          </div>

          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Role Details</h5>
            </div>
            <div className="card-body">
              <form onSubmit={createRole}>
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
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="title-color">
                        SELECTED PERMISSIONS:{" "}
                        {checkedValues.length > 0 
                          ? checkedValues.map(v => v.replace(/_/g, ' ')).join(", ").toUpperCase()
                          : "No permissions selected"}
                      </label>
                      <div className="row mb-3">
                        {checkboxOptions.map((option) => (
                          <div
                            key={option.value}
                            className="col-md-5 col-lg-5 col-sm-12 border rounded px-2 py-3 d-flex justify-content-between mb-1"
                          >
                            <h5 className="mb-0 mt-1">{option.label}</h5>
                            <label className="checkbox mt-1">
                              <input
                                type="checkbox"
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
                      onClick={clearForm}
                      className="btn btn-secondary px-5"
                    >
                      Reset
                    </button>
                    <button type="submit" className="btn btn-primary px-4">
                      Create Role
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

export default Addrole;


