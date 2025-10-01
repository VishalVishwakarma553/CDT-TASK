"use client";
import axios from "axios";
import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    Firstname: "",
    Lastname: "",
    Email: "",
    Password: "",
  });
  const handleFormData = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleFormSubmission = async (e) => {
    e.preventDefault();
    try {
      console.log(formData);
      const response = await axios.post("/api/signup", formData);
      console.log(response);
    } catch (error) {
      console.log("Error in signup", error);
    }
  };
  return (
    <div className="flex justify-center items-center h-screen">
      <form
        onSubmit={handleFormSubmission}
        className="flex flex-col gap-3 p-8 border border-gray-700 space-y-4 max-w-8xl"
      >
        <input
          type="text"
          name="Firstname"
          onChange={handleFormData}
          className="p-4"
          placeholder="Enter your Firstname"
        />
        <input
          type="text"
          name="Lastname"
          onChange={handleFormData}
          className="p-4"
          placeholder="Enter your LastName"
        />
        <input
          type="email"
          name="Email"
          onChange={handleFormData}
          className="p-4"
          placeholder="Enter your email"
        />
        <input
          type="password"
          name="Password"
          onChange={handleFormData}
          className="p-4"
          placeholder="Enter your password"
        />
        <button
          type="submit"
          className="w-full bg-white rounded-2xl cursor-pointer text-black"
        >
          Signup
        </button>
      </form>
    </div>
  );
}
