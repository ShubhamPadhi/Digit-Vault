"use client";
import React, { useState } from "react";
import "./Card.css";
import { useMainContext } from "@/context/MainContext";
import { IoEye, IoEyeOff } from "react-icons/io5";
import UseCardModal from "./UseCard";
const ViewATMCard = () => {
  const { atm, user } = useMainContext();
  const [isShow, setIsShow] = useState(false);

  if (!atm?.card_no) {
    return (
      <>
        <h1>No ATM</h1>
      </>
    );
  }

  const circle1 =
    atm.card_type === "basic"
      ? "bg-blue-600"
      : atm.card_type === "classic"
      ? "bg-teal-600"
      : "bg-rose-600";
  const circle2 =
    atm.card_type === "basic"
      ? "bg-amber-600"
      : atm.card_type === "classic"
      ? "bg-rose-600"
      : "bg-indigo-600";
  return (
    <>
      <div className="flex flex-col">
        <div className="credit-card">
          <div className={`circle1 ${circle1}`}></div>
          <div className={`circle2 ${circle2}`}></div>
          <div className="head">
            <div>
              <i className="fa-solid fa-credit-card fa-2xl"></i>
            </div>
            <div className="capitalize text-white">{atm?.card_type}</div>
          </div>
          <div className="number">
            <div>{atm?.card_no.slice(0, 4)}</div>
            <div>{atm?.card_no.slice(4, 8)}</div>
            <div>{atm?.card_no.slice(8, 12)}</div>
            <div>{atm?.card_no.slice(12, 16)}</div>
          </div>
          <div className="tail">
            <div className="uppercase">{user.name}</div>
            <div className="uppercase flex items-center justify-center gap-x-2">
              <span>CVV: {isShow ? atm.cvv : "".padStart(3, "x")}</span>

              <button
                onClick={() => setIsShow(!isShow)}
                className="text-xl text-white cursor-pointer"
              >
                {isShow ? <IoEyeOff /> : <IoEye />}
              </button>
            </div>
            <div className="exp">
              Exp: &nbsp;
              <span className="exp-date">
                {String(new Date(atm?.expiry).getMonth() + 1).padStart(2, "0")}/
                {new Date(atm?.expiry).getFullYear().toString().slice(-2)}
              </span>
            </div>
          </div>
        </div>
        <div className="mt-6 mb-3 flex justify-center">
          <UseCardModal type={atm.card_type} />
        </div>
      </div>
    </>
  );
};

export default ViewATMCard;
