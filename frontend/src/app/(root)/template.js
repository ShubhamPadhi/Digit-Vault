"use client";
import Loader from "@/components/Loader";
import { FaRegCreditCard } from "react-icons/fa";
import { MdDashboardCustomize } from "react-icons/md";
import { GiReceiveMoney } from "react-icons/gi";
import { FaUserCircle } from "react-icons/fa";
import { useMainContext } from "@/context/MainContext";
import { setIsToggle, SidebarSlicePath } from "@/redux/slice/sidebarSlice";
import { HiDocumentCurrencyRupee } from "react-icons/hi2";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import { useDispatch, useSelector } from "react-redux";
import { TbTransactionRupee } from "react-icons/tb";
const RootTemplate = ({ children }) => {
  const { user } = useMainContext();
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const isToggle = useSelector(SidebarSlicePath);
  const dispatch = useDispatch();
  useEffect(() => {
    if (!user) {
      router.push("/login");
    } else {
      setLoading(false);
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  const CustomMenu = ({ link, text, Icon }) => {
    const pathname = usePathname();
    return (
      <>
        <MenuItem
          style={{
            background: pathname === link ? "#c60036" : "#ffff",
            color: pathname === link ? "white" : "black",
            borderRadius: pathname === link ? "10px" : "0px",
          }}
          icon={<Icon className="text-2xl" />}
          component={<Link href={link} />}
        >
          {text}
        </MenuItem>
      </>
    );
  };
  return (
    <>
      <section className="flex item-start">
        <Sidebar
          breakPoint="lg"
          toggled={isToggle}
          onBackdropClick={() => dispatch(setIsToggle())}
        >
          <Menu
            className="!bg-white
          !min-h-screen  lg:!min-h-[90vh] px-3 py-10"
          >
            <CustomMenu link={"/"} text={"Home"} Icon={MdDashboardCustomize} />
            <CustomMenu
              link={"/amount"}
              text={"Account"}
              Icon={HiDocumentCurrencyRupee}
            />
            <CustomMenu
              link={"/fd-amount"}
              text={"Fixed Deposit"}
              Icon={GiReceiveMoney}
            />
            <CustomMenu
              link={"/transactions"}
              text={"Transactions"}
              Icon={TbTransactionRupee}
            />
            <CustomMenu
              link={"/atm-cards"}
              text={"ATM Cards"}
              Icon={FaRegCreditCard}
            />
            <CustomMenu
              link={"/profile"}
              text={"Profile"}
              Icon={FaUserCircle}
            />
          </Menu>
        </Sidebar>
        <main className="px-1 md:px-3 w-full">{children}</main>
      </section>
    </>
  );
};

export default RootTemplate;
