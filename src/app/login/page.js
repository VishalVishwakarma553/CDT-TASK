"use client";
import axios from "axios";
import Link from "next/link";
import { useState } from "react";

export default function Login() {
  const [formData, setFormData] = useState({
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
      const response = await axios.post("/api/login", formData);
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
          name="Password"
          onChange={handleFormData}
          className="p-4"
          placeholder="Enter your password"
        />
        <button
          type="submit"
          className="w-full bg-white rounded-2xl cursor-pointer text-black"
        >
          Login
        </button>
      <Link href="/resetPassword">Forgot Password? reset here</Link>
      </form>
    </div>
  );
}
