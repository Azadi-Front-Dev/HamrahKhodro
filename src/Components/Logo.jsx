import React from "react";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
const Logo = () => {
  return (
    <div className="flex items-center justify-center mx-auto gap-3 w-fit">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white font-black text-xl">
        <BuildRoundedIcon />
      </div>
      <div>
        <h1 className="text-xl font-black text-slate-900">همراه خودرو</h1>
        <p className="text-xs text-slate-400">همراه مطمئن خودروی شما</p>
      </div>
    </div>
  );
};

export default Logo;
