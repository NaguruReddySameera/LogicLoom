import React, { useState } from "react";
import {
  useNavigate,
  useSearchParams,
  useLocation,
  Navigate,
  Link,
} from "react-router-dom";

import { api } from "@/api/client";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();

  const {
    isAuthenticated,
    isLoadingAuth,
    checkAppState,
  } = useAuth();

  const resolveTarget = () => {
    const fromState = location.state?.from;
    const ret = params.get("return");

    let target = "/";

    if (
      typeof fromState === "string" &&
      fromState.startsWith("/")
    ) {
      target = fromState;
    } else if (ret) {
      try {
        const dec = decodeURIComponent(ret);

        if (dec.startsWith("/")) {
          target = dec;
        }
      } catch {}
    }

    return target;
  };

  const afterAuth = async () => {
    await checkAppState();

    navigate(resolveTarget(), {
      replace: true,
    });
  };

  if (!isLoadingAuth && isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="w-10 h-10 border-4 border-gray-700 border-t-amber-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  const onSubmit = async (e) => {
    e.preventDefault();

    setErr("");
    setLoading(true);

    try {
      await api.auth.login(
        email.trim(),
        password
      );

      await afterAuth();

    } catch (e) {
      const msg =
        e.data?.error ||
        e.message ||
        "Sign in failed";

      setErr(msg);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-black px-4">

      <div className="w-full max-w-md bg-[#121212] border border-[#262626] rounded-xl p-10 shadow-2xl">

        {/* Logo */}

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-amber-500">
            🧠 LogicLoom
          </h1>

          <p className="text-gray-400 mt-2">
            Sign in to continue
          </p>

        </div>

        {/* Form */}

        <form
          onSubmit={onSubmit}
          className="space-y-5"
        >

          {/* Email */}

          <Input
            type="email"
            required
            value={email}
            placeholder="Email"
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="
            h-12
            bg-gray-200
            text-black
            border-0
            rounded-md
            focus-visible:ring-2
            focus-visible:ring-amber-500
            "
          />

          {/* Password */}

          <div className="relative">

            <Input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              required
              value={password}
              placeholder="Password"
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              className="
              h-12
              bg-gray-200
              text-black
              border-0
              rounded-md
              pr-16
              focus-visible:ring-2
              focus-visible:ring-amber-500
              "
            />

            <span
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="
              absolute
              right-4
              top-1/2
              -translate-y-1/2
              text-xs
              text-gray-500
              cursor-pointer
              hover:text-black
              "
            >
              {showPassword
                ? "Hide"
                : "Show"}
            </span>

          </div>

          {/* Error */}

          {err && (
            <p className="text-red-400 text-sm">
              {err}
            </p>
          )}

          {/* Button */}

          <Button
            type="submit"
            disabled={loading}
            className="
            w-full
            h-12
            bg-amber-500
            hover:bg-amber-400
            text-black
            font-bold
            rounded-md
            "
          >
            {loading
              ? "Signing In..."
              : "Sign In"}
          </Button>

        </form>

        {/* Footer */}

        <p className="text-center text-gray-500 mt-6">

          Don't have an account?{" "}

          <Link
            to="/register"
            state={location.state}
            className="
            text-amber-500
            font-semibold
            hover:underline
            "
          >
            Register
          </Link>

        </p>

      </div>

    </div>
  );
}