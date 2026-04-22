import React from "react";
import { useState } from "react";
import axios from "axios";

const Crud = () => {
  const [formData, setFormData] = useState({
    userName: "",
    mobile: "",
    email: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault;

    try {
      const insertData = await axios.post(
        "http://localhost:5000/api/user/create",
        formData,
      );
    } catch (err) {
      console.log("error", err);
    }

    setFormData({
      userName: "",
      mobile: "",
      email: "",
    });
  };

  const handleChange = () => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="userName"
            placeholder="Enter your Name"
            value={formData.userName}
            onChange={handleChange}
          />
          <input
            type="number"
            name="mobile"
            placeholder="Enter your Mobile Number"
            value={formData.mobile}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Enter your Email"
            value={formData.email}
            onChange={handleChange}
          />
          <input type="submit" value={"Submit"} />
        </form>
      </div>
    </>
  );
};

export default Crud;
