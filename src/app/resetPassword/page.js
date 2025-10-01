"use client";
import axios from "axios";
import { useState } from "react";

export default function ResetPass() {
  const [formData, setFormData] = useState({
    Email:"",
    Newpassword: "",
    Confirmpassword: "",
  });
  const handleFormData = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleFormSubmission = async (e) => {
    e.preventDefault();
    try {
      console.log(formData);
      const response = await axios.post("/api/resetPassword", formData);
      console.log(response);
    } catch (error) {
      console.log("Error in login", error);
    }
  };
  return (
    <div className="flex justify-center items-center h-screen">
      <form
        onSubmit={handleFormSubmission}
        className="flex flex-col gap-3 p-8 border border-gray-700 space-y-4 max-w-8xl"
      >
        <input
          type="email"
          name="Email"
          onChange={handleFormData}
          className="p-4"
          placeholder="Enter your email"
        />
        <input
          type="password"
          name="Newpassword"
          onChange={handleFormData}
          className="p-4"
          placeholder="Enter your new password"
        />
        <input
          type="password"
          name="Confirmpassword"
          onChange={handleFormData}
          className="p-4"
          placeholder="Confirm password"
        />
        <button
          type="submit"
          className="w-full bg-white rounded-2xl cursor-pointer text-black"
        >
          Login
        </button>
      </form>
    </div>
  );
}
