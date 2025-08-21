import axios from "axios";
import React, { useEffect, useState } from "react";
import secureLocalStorage from "react-secure-storage";
import swal from "sweetalert";


const Rewardpoint = () => {
  const [rewardValue, setRewardValue] = useState("");
  const [rewardAmount, setRewardAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const [count, setCount] = useState(0);
  const [activePage, setActivePage] = useState(1);
  const [rewardPointlist, setRewardpointlist] = useState([]);

  const token = secureLocalStorage.getItem("adminidtoken");



  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = {
      reward_value: parseFloat(rewardValue),
      reward_amount: parseFloat(rewardAmount),
      ...(editId && { id: editId }),
    };

    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_KEY}reward_point/insert`,
        data,
        options
      );

      if (res.data.result === true) {
        swal({
          title: editId ? "Updated!" : "Added!",
          text:
            res.data.message ||
            `Reward ${editId ? "updated" : "added"} successfully`,
          icon: "success",
          button: "OK",
        });
        resetForm();
        fetchpercentage();
      }
    } catch (err) {
      console.error(err);
      swal({
        title: "Error",
        text: err.response?.data?.message || "Operation failed",
        icon: "error",
        button: "OK",
      });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setRewardValue("");
    setRewardAmount("");
    setEditId(null);
  };

  const fetchpercentage = async () => {
    try {
      const options = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const res = await axios.get(
        `${process.env.REACT_APP_API_KEY}reward_point/get`,
        options
      );
console.log("Reward Point value:", res.data?.data[0]?.reward_value );
console.log("Reward amount:", res.data?.data[0]?.reward_amount);
      setRewardValue(res.data?.data[0]?.reward_value || "");
      setRewardAmount(res.data?.data[0]?.reward_amount || "");
      setRewardpointlist(res.data?.data || []);
      setCount(res.data?.data?.length || 0);
    } catch (error) {
      console.error("Error fetching Reward :", error);
    }
  };



  useEffect(() => {
    fetchpercentage();
  }, []);

  // useEffect(() => {
  //   if (rewardValue && !isNaN(rewardValue)) {
  //     const calculatedAmount = (parseFloat(rewardValue) / 5).toFixed(2);
  //     setRewardAmount(calculatedAmount);
  //   } else {
  //     setRewardAmount("");
  //   }
  // }, [rewardValue]);

  return (
    <div
      className="container row"
      style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}>
      <div className="col-lg-3 col-md-4">{/* <Sidebar /> */}</div>

      <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
        <div className="mt-3 mb-5">
          <h2 className="h1 mb-0 text-capitalize d-flex align-items-center gap-2">
            <img
              width={20}
              src="https://6valley.6amtech.com/public/assets/back-end/img/withdraw-icon.png"
              alt=""
            />
            Reward Point
            <span className="badge badge-soft-dark radius-50"></span>
          </h2>
        </div>

        <div className="card">
          <div className="card-header">
            <h4 className="card-title">
              {editId
                ? "Update Reward Point"
                : "Add Reward Point"}
            </h4>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="form-group">
                    <label htmlFor="rewardValue">Reward Value (Points)</label>
                    <input
                      type="number"
                      className="form-control"
                      id="rewardValue"
                      value={rewardValue}
                      onChange={(e) => setRewardValue(e.target.value)}
                      placeholder="Enter Reward Points"
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="form-group">
                    <label htmlFor="rewardAmount">Reward Amount (₹)</label>
                    <input
                      type="number"
                      className="form-control"
                      id="rewardAmount"
                      value={rewardAmount}
                      onChange={(e) => setRewardAmount(e.target.value)}
                      placeholder="Calculated Amount"
                      required
                   
                    />
                  </div>
                </div>
              </div>

              <div className="text-end gap-3 d-flex justify-content-end ">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}>
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-1"
                        role="status"
                        aria-hidden="true"></span>
                      {editId ? "Updating..." : "Submitting..."}
                    </>
                  ) : editId ? (
                    "Update"
                  ) : (
                    "Submit"
                  )}
                </button>
                {editId && (
                  <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={resetForm}
                    disabled={loading}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rewardpoint;