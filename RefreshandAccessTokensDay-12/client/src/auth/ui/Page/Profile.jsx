import { useEffect, useState } from "react";
import { useAuthHook } from "../../hooks/authHooks";

const Profile = () => {
  const { getMe } = useAuthHook();
  const [user, setUser] = useState(null);

  const getMeAPI = async () => {
    try {
      const res = await getMe();
      setUser(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getMeAPI();
  }, []);

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-white flex items-center justify-center px-5">
      <div className="w-full max-w-md">
        <div className="border border-white/10 bg-[#141414] rounded-2xl p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-10">
            <span className="text-xs tracking-[0.3em] uppercase text-zinc-500">
              Account / Profile
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          </div>

          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-zinc-600 to-zinc-900 border border-white/10 flex items-center justify-center mb-6">
            <span className="text-3xl font-light text-white">
              {user?.name?.charAt(0)?.toUpperCase() || "?"}
            </span>
          </div>

          <p className="text-sm text-zinc-500 mb-2">Welcome back</p>

          <h1 className="text-3xl font-semibold tracking-tight mb-10">
            {user?.name || "Loading..."}
          </h1>

          <div className="border-t border-white/10 pt-6 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-zinc-500 mb-2">
                Full name
              </p>
              <p className="text-base text-zinc-200">{user?.name || "—"}</p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-zinc-500 mb-2">
                Email address
              </p>
              <p className="text-base text-zinc-200 break-all">
                {user?.email || "—"}
              </p>
            </div>
          </div>

          <div className="mt-10 pt-5 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs text-zinc-600">PERSONAL ACCOUNT</span>
            <span className="text-xs text-zinc-500">PROFILE</span>
          </div>
        </div>

        <p className="text-center text-xs text-zinc-600 mt-6">
          Your account information
        </p>
      </div>
    </div>
  );
};

export default Profile;
