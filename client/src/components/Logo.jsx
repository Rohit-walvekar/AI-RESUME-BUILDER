import React from "react";

const Logo = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-0.5 font-semibold text-[#020618] tracking-tight select-none ${className}`}>
      <span className="leading-none">resumify</span>
      <span className="size-[7px] rounded-full bg-[#00A63E] self-end mb-[6px] ml-0.5"></span>
    </div>
  );
};

export default Logo;
