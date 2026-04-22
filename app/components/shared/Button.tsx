import Link from "next/link";
import React from "react";

const Button = ({bg,text}) => {
  return <Link

  style={{
    backgroundColor: bg ? "#17696A" : "transparent",
    color:bg ? "white" : "#17696A"
  }}
  href={"/"} className="border border-main w-fit px-7 py-2 rounded-md text-lg ">
    {text}
  </Link>;
};

export default Button;
