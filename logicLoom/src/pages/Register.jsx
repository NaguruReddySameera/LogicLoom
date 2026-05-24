import React, { useState } from "react";
import { useNavigate, useSearchParams, useLocation, Navigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { api } from "@/api/client";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [mobile, setMobile] = useState("");
  const [gender, setGender] = useState("prefer_not_to_say");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const { isAuthenticated, isLoadingAuth, checkAppState } = useAuth();

  const resolveTarget = () => {
    const fromState = location.state?.from;
    const ret = params.get("return");
    let target = "/";
    if (typeof fromState === "string" && fromState.startsWith("/")) target = fromState;
    else if (ret) {
      try {
        const dec = decodeURIComponent(ret);
        if (dec.startsWith("/")) target = dec;
      } catch {
        /* ignore */
      }
    }
    return target;
  };

  const afterAuth = async () => {
    await checkAppState();
    navigate(resolveTarget(), { replace: true });
  };

  if (!isLoadingAuth && isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin" />
      </div>
    );
  }

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    if (password !== confirm) {
      setErr("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await api.auth.register({
        email: email.trim(),
        password,
        full_name: fullName.trim(),
        mobile: mobile.trim(),
        gender,
      });
      await afterAuth();
    } catch (e) {
      const msg = e.data?.error || e.message || "Registration failed.";
      setErr(typeof msg === "string" ? msg : "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  const onGoogleSuccess = async (cred) => {
    setErr("");
    setLoading(true);
    try {
      await api.auth.loginGoogle({ credential: cred.credential });
      await afterAuth();
    } catch (e) {
      const msg = e.data?.error || e.message || "Google sign-in failed.";
      setErr(typeof msg === "string" ? msg : "Google sign-in failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950">
      <div className="w-full max-w-sm space-y-4 p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900 dark:text-white">Create account</h1>

        {googleClientId && (
          <div className="flex justify-center [&_iframe]:!mx-auto">
            <GoogleLogin
              onSuccess={onGoogleSuccess}
              onError={() => setErr("Google sign-in was cancelled or failed.")}
              useOneTap={false}
            />
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="reg-name">Full name</Label>
            <Input
              id="reg-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
              autoComplete="name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reg-email">Email</Label>
            <Input
              id="reg-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reg-mobile">Mobile (optional)</Label>
            <Input
              id="reg-mobile"
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="+1 …"
              autoComplete="tel"
            />
          </div>
          <div className="space-y-2">
            <Label>Gender</Label>
            <Select value={gender} onValueChange={setGender}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="prefer_not_to_say">Prefer not to say</SelectItem>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="reg-password">Password</Label>
            <Input
              id="reg-password"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              autoComplete="new-password"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reg-confirm">Confirm password</Label>
            <Input
              id="reg-confirm"
              type="password"
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              autoComplete="new-password"
            />
          </div>
          {err && <p className="text-sm text-red-600 dark:text-red-400">{err}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Creating account…" : "Register"}
          </Button>
        </form>

        <p className="text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link
            to="/login"
            state={location.state}
            className="text-slate-900 dark:text-white underline underline-offset-2"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
