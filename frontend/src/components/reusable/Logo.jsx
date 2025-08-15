import React from "react";
import Link from "next/link";
const Logo = () => {
  return (
    <>
      <Link href={"/"}>
        <img
          src="/Logo1.png"
          className="w-[10%] md:w-[20%] lg:w-[10%]"
          alt=""
        />
      </Link>
    </>
  );
};
export default Logo;
