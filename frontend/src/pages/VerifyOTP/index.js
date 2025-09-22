import React, { Component } from "react";
import axios from "axios";

class VerifyOTP extends Component {
  state = {
    otp: "",
    message: "",
    loading: false,
  };

  handleChange = (e) => {
    this.setState({ otp: e.target.value });
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    const { otp } = this.state;
    const userId = this.props.location.state?.userId;

    if (!userId) {
      this.setState({ message: "Invalid verification link" });
      return;
    }

    this.setState({ loading: true });
    try {
      const response = await axios.post("/api/auth/verifyOTP", { userId, otp });
      this.setState({ message: response.data.message });
      setTimeout(() => {
        this.props.history.push("/login");
      }, 2000);
    } catch (error) {
      this.setState({ 
        message: error.response?.data?.error || "Verification failed" 
      });
    }
    this.setState({ loading: false });
  };

  render() {
    const { otp, message, loading } = this.state;
    
    return (
      <div className="background-container pt-5">
        <div className="container">
          <h1 className="header">Verify Your Email</h1>
          <p className="text-white">Please enter the OTP sent to your email</p>
          <form onSubmit={this.handleSubmit}>
            <div className="form-group mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={this.handleChange}
                maxLength="6"
                required
              />
            </div>
            {message && <p className="text-white bg-info p-2">{message}</p>}
            <button 
              type="submit" 
              className="btn special-btn"
              disabled={loading || otp.length !== 6}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </form>
        </div>
      </div>
    );
  }
}

export default VerifyOTP;