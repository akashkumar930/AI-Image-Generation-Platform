import { useAuth } from "@/context/auth-context";
import { User, Mail, Shield, Calendar } from "lucide-react";

const Profile = () => {
  const { user } = useAuth();

  if (!user) return null;

  const fields = [
    { icon: User, label: "Name", value: user.name },
    { icon: Mail, label: "Email", value: user.email },
    { icon: Shield, label: "Role", value: user.role },
    { icon: Calendar, label: "Joined", value: new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) },
  ];

  return (
    <main className="relative flex min-h-[calc(100vh-3.5rem)] w-full items-center justify-center overflow-hidden bg-slate-50 px-4 py-8 dark:bg-[#09090b]">
      {/* Ambient blobs */}
      <div className="blob-violet pointer-events-none absolute -left-40 -top-40 h-[35rem] w-[35rem] rounded-full" />
      <div className="blob-pink pointer-events-none absolute -bottom-40 -right-40 h-[35rem] w-[35rem] rounded-full" />
      <div className="grid-bg pointer-events-none absolute inset-0" />

      <div className="glass-card relative z-10 w-full max-w-md rounded-3xl p-10">
        {/* Avatar */}
        <div className="mb-6 flex flex-col items-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-violet-600 text-3xl font-black text-white ring-4 ring-violet-500/30 ring-offset-4 ring-offset-transparent">
            {user.name?.[0]?.toUpperCase() || "?"}
          </div>
          <h1 className="text-brand-gradient text-2xl font-black tracking-tight">{user.name}</h1>
        </div>

        {/* Info fields */}
        <div className="flex flex-col gap-4">
          {fields.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3 rounded-xl border border-violet-500/15 bg-violet-600/5 px-4 py-3">
              <Icon size={16} className="shrink-0 text-violet-500" />
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">{label}</p>
                <p className="text-sm font-medium text-gray-700 dark:text-zinc-300">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Profile;