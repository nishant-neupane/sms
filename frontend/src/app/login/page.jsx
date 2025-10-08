"use client";

import { useState, useRef, useEffect, useContext } from "react";
import AuthLayout from "@/components/AuthLayout";
import { useRouter } from "next/navigation";
import { login, register } from "@/lib/api/Auth";
import { AuthContext } from "@/context/AuthContext";
import Image from "next/image";

export default function Login() {
  const [activeTab, setActiveTab] = useState("login");
  const { setAuth } = useContext(AuthContext);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const loginRef = useRef(null);
  const signupRef = useRef(null);
  const [underlineStyle, setUnderlineStyle] = useState({});
  const router = useRouter();

  useEffect(() => {
    const updateUnderline = () => {
      const ref = activeTab === "login" ? loginRef.current : signupRef.current;
      if (ref) {
        setUnderlineStyle({
          width: ref.offsetWidth + "px",
          left: ref.offsetLeft + "px",
        });
      }
    };

    updateUnderline();
    window.addEventListener("resize", updateUnderline);
    return () => window.removeEventListener("resize", updateUnderline);
  }, [activeTab]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.target);
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const data = await login({
        email,
        password,
      });

      setAuth({
        role: data.user?.role || data.role,
        user_id: data.user?.id || data.user_id,
        username: data.user?.name || data.user?.full_name,
        email: data.user?.email,
      });

      router.push("/");
    } catch (error) {
      setError(error.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.target);
    const full_name = formData.get("full_name");
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const data = await register({
        full_name,
        email,
        password,
        role: "user",
      });

      if (data.token || data.user) {
        setAuth({
          role: data.user?.role || "user",
          user_id: data.user?.id || data.user_id,
          username: data.user?.full_name || full_name,
          email: data.user?.email || email,
        });

        router.push("/");
      }
    } catch (error) {
      console.error("Signup failed:", error);
      setError(error.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/login/google-oauth2/`;
  };

  const handleGoogleSignup = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/login/google-oauth2/?signup=true`;
  };
  const handleOrganizationSignup = () => {
    window.location.href = `/signup`;
  };

  return (
    <AuthLayout>
      <div className="flex items-center justify-center bg-white py-16 px-6">
        <div className="w-full max-w-2xl">
          <div className="flex justify-between items-center">
            <div>
              <Image src="/login/logo.png" alt="Logo" width={180} height={40} />
            </div>
            <div>
              <button
                onClick={() => handleOrganizationSignup()}
                className="font-epilogue font-medium text-sm text-black tracking-wide cursor-pointer"
              >
                Sign in as <span className="font-semibold">Organization</span>
              </button>
            </div>
          </div>
          <div className="flex relative border-b-2 border-[#c7c7c7] w-full mb-6">
            <button
              ref={loginRef}
              className={`flex-1 text-center px-4 py-2 font-epilogue font-[600] text-base leading-[160%] transition-colors cursor-pointer ${
                activeTab === "login"
                  ? "text-black"
                  : "text-[#515B6F] hover:text-black"
              }`}
              onClick={() => setActiveTab("login")}
            >
              Login
            </button>
            <button
              ref={signupRef}
              className={`flex-1 text-center px-4 py-2 font-epilogue font-[600] text-base leading-[160%] transition-colors cursor-pointer ${
                activeTab === "signup"
                  ? "text-black"
                  : "text-[#515B6F] hover:text-black"
              }`}
              onClick={() => setActiveTab("signup")}
            >
              Signup
            </button>

            <span
              className="absolute -bottom-0.5 h-0.5 transition-all duration-300"
              style={{
                width: `${100 / 2}%`,
                left: activeTab === "login" ? "0%" : "50%",
                backgroundColor: activeTab === "login" ? "#000" : "#000",
              }}
            />
          </div>

          {error && (
            <div className="p-4 bg-red-100 text-red-700 rounded text-sm">
              {error}
            </div>
          )}

          {activeTab === "login" ? (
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
                <span className="font-epilogue font-[400] text-base leading-[160%] text-[#202430]">
                  Or login with email
                </span>
                <hr className="flex-grow border-t border-gray-300" />
              </div>

              <form className="space-y-6" onSubmit={handleLogin}>
                <div className="space-y-2">
                  <label className="font-epilogue font-[600] text-base leading-[160%] text-[#515B6F]">
                    Email Address
                  </label>
                  <input
                    name="email"
                    type="email"
                    placeholder="Enter email address"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-epilogue font-[400] text-base leading-[160%] text-[#202430]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="font-epilogue font-[600] text-base leading-[160%] text-[#515B6F]">
                    Password
                  </label>
                  <input
                    name="password"
                    type="password"
                    placeholder="Enter password"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-epilogue font-[400] text-base leading-[160%] text-[#202430]"
                  />
                </div>

                <div className="flex items-center justify-between font-epilogue font-[400] text-base leading-[160%] text-[#515B6F]">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      className="form-checkbox accent-blue-600"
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
                  className="w-full bg-[#4640DE] text-white py-3 rounded hover:bg-[#3730c0] transition-colors font-epilogue font-[700] text-base leading-[160%] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>

              <p className="pt-2 font-epilogue font-[400] text-base leading-[160%] text-[#202430] text-center">
                Don't have an account?{" "}
                <button
                  onClick={() => setActiveTab("signup")}
                  className="text-[#4640DE] font-[600] hover:underline"
                >
                  Sign Up
                </button>
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <button
                onClick={handleGoogleSignup}
                className="font-epilogue font-medium text-base leading-[160%] text-[#000] w-full border border-gray-300 py-3 rounded flex items-center justify-center space-x-2 hover:bg-gray-100 transition-colors"
              >
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  className="w-5 h-5"
                />
                <span>Sign up with Google</span>
              </button>

              <div className="flex items-center justify-center gap-4">
                <hr className="flex-grow border-t border-gray-300" />
                <span className="font-epilogue font-[400] text-base leading-[160%] text-[#202430]">
                  Or sign up with email
                </span>
                <hr className="flex-grow border-t border-gray-300" />
              </div>

              <form className="space-y-6" onSubmit={handleSignup}>
                <div className="space-y-2">
                  <label className="font-epilogue font-[600] text-base leading-[160%] text-[#515B6F]">
                    Full name
                  </label>
                  <input
                    name="full_name"
                    type="text"
                    placeholder="Enter your full name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-epilogue font-[400] text-base leading-[160%] text-[#202430]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="font-epilogue font-[600] text-base leading-[160%] text-[#515B6F]">
                    Email Address
                  </label>
                  <input
                    name="email"
                    type="email"
                    placeholder="Enter your Email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-epilogue font-[400] text-base leading-[160%] text-[#202430]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="font-epilogue font-[600] text-base leading-[160%] text-[#515B6F]">
                    Password
                  </label>
                  <input
                    name="password"
                    type="password"
                    placeholder="Enter your Password"
                    required
                    minLength={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-epilogue font-[400] text-base leading-[160%] text-[#202430]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#4640DE] text-white py-3 rounded hover:bg-[#3730c0] transition-colors font-epilogue font-[700] text-base leading-[160%] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Creating Account..." : "Continue"}
                </button>
              </form>

              <p className="pt-2 font-epilogue font-[400] text-base leading-[160%] text-[#202430] text-center">
                Already have an account?{" "}
                <button
                  onClick={() => setActiveTab("login")}
                  className="text-[#4640DE] font-[600] hover:underline"
                >
                  Login
                </button>
              </p>
            </div>
          )}
        </div>
      </div>
    </AuthLayout>
  );
}
