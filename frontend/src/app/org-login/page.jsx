"use client";

import { useState, useContext } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/api/Auth";
import { AuthContext } from "@/context/AuthContext";
import Image from "next/image";
import AuthLayout from "@/components/AuthLayout";

export default function OrganizationLogin() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { setAuth } = useContext(AuthContext);
  const router = useRouter();

  const handleOrganizationLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.target);
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const data = await login({ email, password });

      if (data.user?.role !== "organization" && data.role !== "organization") {
        setError("Please login through the user login page.");
        setLoading(false);
        return;
      }

      setAuth({
        role: data.user?.role || data.role,
        user_id: data.user?._id || data.user_id,
        username: data.user?.organizationName || data.user?.full_name,
        email: data.user?.email,
      });

      router.push("/dashboard/organization");
    } catch (error) {
      console.error("Organization login failed:", error);
      setError(error.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/login/google-oauth2/?role=organization`;
  };

  return (
    <AuthLayout>
      <div className="flex items-center justify-center bg-white py-16 px-6 min-h-screen">
        <div className="w-full max-w-2xl">
          <div className="flex justify-between items-center mb-8">
            <Image src="/login/logo.png" alt="Logo" width={180} height={40} />
            <button
              onClick={() => router.push("/")}
              className="font-epilogue font-medium text-sm text-black tracking-wide cursor-pointer"
            >
              Sign in as{" "}
              <span className="font-semibold text-[#4640DE] hover:underline">
                User
              </span>
            </button>
          </div>

          <h2 className="text-2xl font-epilogue font-[700] text-[#202430] mb-2">
            Organization Login
          </h2>
          <p className="text-[#515B6F] font-epilogue mb-6">
            Access your organization dashboard.
          </p>

          {error && (
            <div className="p-4 bg-red-100 text-red-700 rounded text-sm mb-4">
              {error}
            </div>
          )}

          <div className="space-y-6">
            <button
              onClick={handleGoogleLogin}
              className="font-epilogue font-medium text-base leading-[160%] text-[#000] w-full border border-gray-300 py-3 rounded flex items-center justify-center space-x-2 hover:bg-gray-100 transition-colors"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5 h-5"
              />
              <span>Login with Google</span>
            </button>

            <div className="flex items-center justify-center gap-4">
              <hr className="flex-grow border-t border-gray-300" />
              <span className="font-epilogue text-base text-[#202430]">
                Or login with email
              </span>
              <hr className="flex-grow border-t border-gray-300" />
            </div>

            <form className="space-y-6" onSubmit={handleOrganizationLogin}>
              <div className="space-y-2">
                <label className="font-epilogue font-[600] text-base text-[#515B6F]">
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="Enter organization email"
                  required
                  className="w-full px-4 py-3 border border-[#D1D5DB] text-[#111827] placeholder:text-gray-400 bg-[#F9FAFB] rounded focus:outline-none focus:ring-2 focus:ring-[#4640DE] focus:border-transparent transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="font-epilogue font-[600] text-base text-[#515B6F]">
                  Password
                </label>
                <input
                  name="password"
                  type="password"
                  placeholder="Enter password"
                  required
                  className="w-full px-4 py-3 border border-[#D1D5DB] text-[#111827] placeholder:text-gray-400 bg-[#F9FAFB] rounded focus:outline-none focus:ring-2 focus:ring-[#4640DE] focus:border-transparent transition-all"
                />
              </div>

              <div className="flex items-center justify-between text-sm text-[#515B6F]">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    className="form-checkbox accent-[#4640DE]"
                  />
                  <span>Remember me</span>
                </label>
                <a
                  href="/forgot-password"
                  className="text-[#4640DE] hover:underline"
                >
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#4640DE] text-white py-3 rounded hover:bg-[#3730c0] transition-colors font-epilogue font-[700] text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}
