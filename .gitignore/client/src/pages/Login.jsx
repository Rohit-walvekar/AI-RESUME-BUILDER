import { Loader2, Lock, Mail, User2Icon } from "lucide-react";
import React from "react";
import { useDispatch } from "react-redux";
import { login } from "../app/features/authSlice";
import toast from "react-hot-toast";
import api from "../configs/api";

const Login = () => {
  const dispatch = useDispatch();
  const query = new URLSearchParams(window.location.search);
  const urlState = query.get("state");
  const [state, setState] = React.useState(urlState || "login");
  const [captcha, setCaptcha] = React.useState("");
  const [generatedCaptcha, setGeneratedCaptcha] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    password: "",
  });

  const generateCaptcha = () => {
    const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let result = "";
    for (let i = 0; i < 6; i++) {
      result += chars[Math.floor(Math.random() * chars.length)];
    }
    setGeneratedCaptcha(result);
    setCaptcha("");
  };

  React.useEffect(() => {
    if (state === "forgot-password") {
      generateCaptcha();
    }
  }, [state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (state === "forgot-password") {
        if (captcha !== generatedCaptcha) {
          toast.error("Invalid Captcha");
          generateCaptcha();
          setLoading(false);
          return;
        }
        const { data } = await api.post(`/api/users/forgot-password`, {
          email: formData.email,
        });
        toast.success(data.message);
        setState("reset-password");
        setLoading(false);
        return;
      }

      if (state === "reset-password") {
        const { data } = await api.post(`/api/users/reset-password`, {
          email: formData.email,
          password: formData.password,
        });
        toast.success(data.message);
        setState("login");
        setLoading(false);
        return;
      }

      const { data } = await api.post(`/api/users/${state}`, formData);
      dispatch(login(data));
      sessionStorage.setItem("token", data.token);
      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const getLoadingMessage = () => {
    if (state === "forgot-password") return "Email is verifying...";
    if (state === "reset-password") return "Resetting password...";
    if (state === "login") return "Logging in...";
    if (state === "register") return "Registering...";
    return "Processing...";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 relative">
      {loading && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 bg-white px-6 py-3 rounded-xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-100 animate-in fade-in slide-in-from-top-4 duration-300">
          <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
          <span className="text-gray-700 font-medium text-sm">
            {getLoadingMessage()}
          </span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="sm:w-[350px] w-full text-center border border-gray-300/60 rounded-2xl px-8 bg-white"
      >
        <h1 className="text-gray-900 text-3xl mt-10 font-medium">
          {state === "login"
            ? "Login"
            : state === "register"
            ? "Register"
            : state === "forgot-password"
            ? "Verify Email"
            : "Reset Password"}
        </h1>
        <p className="text-gray-500 text-sm mt-2">
          {state === "login"
            ? "Please login to continue"
            : state === "register"
            ? "Please register to continue"
            : state === "forgot-password"
            ? "Enter your email and captcha"
            : "Enter your new password"}
        </p>

        {state === "register" && (
          <div className="flex items-center mt-6 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden px-6 gap-2">
            <User2Icon size={16} color="#6B7280" />
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="border-none outline-none ring-0 text-sm w-full"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
        )}

        {(state === "login" ||
          state === "register" ||
          state === "forgot-password") && (
          <div className="flex items-center w-full mt-4 bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden px-6 gap-2">
            <Mail size={13} color="#6B7280" />
            <input
              type="email"
              name="email"
              placeholder="Email id"
              className="flex-1 border-none outline-none ring-0 text-sm"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={state === "reset-password" || loading}
            />
          </div>
        )}

        {state === "forgot-password" && (
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2 px-2">
              <span className="text-lg font-mono bg-gray-100 px-4 py-1 rounded-lg tracking-widest select-none line-through decoration-gray-400 decoration-2">
                {generatedCaptcha}
              </span>
              <button
                type="button"
                onClick={generateCaptcha}
                disabled={loading}
                className="text-xs text-green-500 hover:underline disabled:opacity-50"
              >
                Refresh
              </button>
            </div>
            <div className="flex items-center w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden px-6 gap-2">
              <input
                type="text"
                placeholder="Enter Captcha"
                className="flex-1 border-none outline-none ring-0 text-sm"
                value={captcha}
                onChange={(e) => setCaptcha(e.target.value)}
                required
                disabled={loading}
              />
            </div>
          </div>
        )}

        {(state === "login" ||
          state === "register" ||
          state === "reset-password") && (
          <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden px-6 gap-2">
            <Lock size={13} color="#6B7280" />
            <input
              type="password"
              name="password"
              placeholder={
                state === "reset-password" ? "New Password" : "Password"
              }
              className="border-none outline-none ring-0 text-sm w-full"
              value={formData.password}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
        )}

        {state === "login" && (
          <div className="mt-4 text-left text-green-500">
            <button
              className="text-sm"
              type="button"
              onClick={() => setState("forgot-password")}
              disabled={loading}
            >
              Forget password?
            </button>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full h-11 rounded-full text-white bg-green-500 hover:opacity-90 transition-opacity disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {state === "login"
            ? "Login"
            : state === "register"
            ? "Register"
            : state === "forgot-password"
            ? "Verify Email"
            : "Reset Password"}
        </button>

        <p
          onClick={() => {
            if (loading) return;
            if (state === "forgot-password" || state === "reset-password") {
              setState("login");
            } else {
              setState((prev) => (prev === "login" ? "register" : "login"));
            }
          }}
          className={`text-gray-500 text-sm mt-3 mb-11 ${
            loading ? "cursor-not-allowed opacity-50" : "cursor-pointer"
          }`}
        >
          {state === "login"
            ? "Don't have an account?"
            : state === "register"
            ? "Already have an account?"
            : "Back to Login"}{" "}
          <span className="text-green-500 hover:underline">click here</span>
        </p>
      </form>
    </div>
  );
};

export default Login;
