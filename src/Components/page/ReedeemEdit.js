import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import secureLocalStorage from "react-secure-storage";
import swal from "sweetalert";

const ReedeemEdit = () => {
  const id = secureLocalStorage.getItem("customerId"); 
  const transaction_id = secureLocalStorage.getItem("transection_id"); 
  const token = secureLocalStorage.getItem("adminidtoken");

  const [transactionId, setTransactionId] = useState(transaction_id || ""); // 👈 agar value hai to set karo
  const [status, setStatus] = useState("Completed");

  const Navigate = useNavigate();

  // === API CALL ===
  const addTransection = async (e) => {
    e.preventDefault();

    if (!transactionId) {
      alert("Please enter Transaction ID");
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_KEY}update_redeem_point/status`,
        {
          id: id, 
          transaction_id: transactionId,
          status: status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Response:", response.data);
      swal("Success!", "Transaction updated successfully!", "success").then(() => {
        Navigate("/RedeemPoint");
      });

    } catch (error) {
      console.error("Error:", error);
      alert("Failed to update transaction");
    }
  };

  return (
    <div>
      <div
        className="container row"
        style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}
      >
        <div className="col-lg-3 col-md-4"></div>
        <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
          <div className="mt-3 mb-5">
            <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
              <h2 className="h1 mb-1 text-capitalize d-flex align-items-center gap-2 mt-3 pl-3">
                Update Transaction
              </h2>
            </div>

            <div className="col-md-12">
              <div className="card">
                <div className="card-body">
                  <form
                    encType="multipart/form-data"
                    className="banner_form"
                    onSubmit={addTransection}
                  >
                    <div className="row">
                      {/* Transaction ID (optional show) */}
                      {transactionId && (   // 👈 agar value hai tab show karega
                        <div className="col-md-6">
                          <div className="form-group">
                            <label className="title-color text-capitalize">
                              Transaction ID
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="Please Enter Transaction ID"
                              className="form-control w-100"
                              value={transactionId}
                              onChange={(e) => setTransactionId(e.target.value)}
                            />
                          </div>
                        </div>
                      )}

                      {/* Status Dropdown */}
                      <div className="col-md-6">
                        <div className="form-group">
                          <label className="title-color text-capitalize">
                            Status
                          </label>
                          <select
                            id="status"
                            className="form-control"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                          >
                            <option value="Completed">Completed</option>
                          </select>
                        </div>
                      </div>

                      {/* Buttons */}
                      <div className="col-12 d-flex justify-content-end flex-wrap gap-10">
                        <button type="submit" className="btn btn--primary px-4">
                          Save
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

export default ReedeemEdit;
