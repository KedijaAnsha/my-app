import React, { useState } from "react";

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill in both fields.");
      return;
    }

    setError("");
    console.log("Login Successful:", { email, password });
    alert("Logged in successfully!");
  };

  return (
    <div className="max-w-sm mx-auto bg-white p-8 rounded-2xl shadow-md mt-16">
      <h2 className="text-2xl font-semibold text-center mb-6 text-gray-700">Login</h2>
      {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label className="block mb-3">
          <span className="text-gray-700">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
          />
        </label>

        <label className="block mb-5">
          <span className="text-gray-700">Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
          />
        </label>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Login
        </button>
      </form>

      <p className="text-sm text-center text-gray-600 mt-4">
        Don't have an account? <a href="#" className="text-blue-500 hover:underline">Sign up</a>
      </p>
    </div>
  );
};

export default LoginForm;
