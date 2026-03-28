import { useState } from "react";
import { toast } from "sonner";
import { useNavigate, NavLink } from "react-router";
import { useAuth } from "@/context/auth-context";
import { Sparkles, Mail, Lock, User, ArrowRight, Loader2, Eye, EyeOff } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();
  const { isSignedIn, login } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cpassword, setCpassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  if (isSignedIn) navigate("/");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== cpassword) {
      toast.error("Passwords do not match", { position: "top-center" });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!data.success) {
        toast.error(data.message, { position: "top-center" });
      } else {
        toast.success(data.message, { position: "top-center" });
        login(data.token, data.data);
        navigate("/");
      }
    } catch (error) {
      toast.error(error.message, { position: "top-center" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-[calc(100vh-3.5rem)] w-full items-center justify-center overflow-hidden bg-slate-50 px-4 py-8 dark:bg-[#09090b]">
      {/* Ambient blobs */}
      <div className="blob-violet pointer-events-none absolute -left-40 -top-40 h-[35rem] w-[35rem] rounded-full" />
      <div className="blob-pink pointer-events-none absolute -bottom-40 -right-40 h-[35rem] w-[35rem] rounded-full" />
      <div className="grid-bg pointer-events-none absolute inset-0" />

      <div className="relative z-10 w-full max-w-md">
        <div className="glass-card w-full rounded-3xl p-10">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="bg-brand-gradient mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl shadow-[0_0_24px_rgba(124,58,237,0.5)]">
              <Sparkles size={24} className="text-white" />
            </div>
            <h1 className="text-brand-gradient text-3xl font-black tracking-tight">Create Account</h1>
            <p className="mt-2 text-sm text-gray-500 dark:text-zinc-400">Start generating AI images today</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Name */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-violet-700 dark:text-violet-300">Full Name</label>
              <div className="relative">
                <User size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-500" />
                <input className="brand-input w-full rounded-xl py-2.5 pl-10 pr-4 text-sm" type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-violet-700 dark:text-violet-300">Email</label>
              <div className="relative">
                <Mail size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-500" />
                <input className="brand-input w-full rounded-xl py-2.5 pl-10 pr-4 text-sm" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-violet-700 dark:text-violet-300">Password</label>
              <div className="relative">
                <Lock size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-500" />
                <input className="brand-input w-full rounded-xl py-2.5 pl-10 pr-10 text-sm" type={showPw ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer border-none bg-transparent p-0 text-violet-500 hover:text-violet-700 dark:hover:text-violet-300">
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-violet-700 dark:text-violet-300">Confirm Password</label>
              <div className="relative">
                <Lock size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-500" />
                <input className={`brand-input w-full rounded-xl py-2.5 pl-10 pr-4 text-sm ${cpassword && cpassword !== password ? "!border-red-500/50" : ""}`} type="password" placeholder="••••••••" value={cpassword} onChange={(e) => setCpassword(e.target.value)} required />
              </div>
              {cpassword && cpassword !== password && <p className="mt-1 text-xs text-red-500">Passwords don't match</p>}
            </div>

            <button type="submit" disabled={loading} className="glow-btn mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl py-3 text-base font-bold text-white">
              {loading ? <Loader2 size={18} className="animate-spin" /> : <><span>Create Account</span><ArrowRight size={16} /></>}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500 dark:text-zinc-500">
            Already have an account?{" "}
            <NavLink to="/auth/login" className="font-semibold text-violet-600 no-underline hover:text-violet-500 dark:text-violet-400 dark:hover:text-violet-300">Sign In</NavLink>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Register;
