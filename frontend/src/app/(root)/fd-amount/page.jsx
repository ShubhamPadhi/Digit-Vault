"use client";
import HeaderName from "@/components/HeaderName";
import React, { Suspense, useEffect, useState } from "react";
import AddNewFdModal from "./+___components/AddNewFdModal";
import FDCard from "./+___components/FDCard";
import { axiosClient } from "@/utils/AxiosClient";
import CustomLoader from "@/components/reusable/CustomLoader";
import { toast } from "react-toastify";

const FDPage = () => {
  const [deposits, setDeposits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isUpdate, setIsUpdate] = useState(false);
  const fetchAllDeposits = async () => {
    try {
      setLoading(true);
      const response = await axiosClient.get("/fd/get-all", {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      });
      const data = await response.data;
      setDeposits(data);
    } catch (error) {
      toast.error(error?.response?.data?.msg || error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchAllDeposits();
  }, [isUpdate]);

  if (loading) {
    return (
      <div className="w-full min-h-screen flex justify-center items-center">
        <CustomLoader />
      </div>
    );
  }
  return (
    <>
      <div className="container py-10">
        <HeaderName />
        <div className="py-10 grid grid-cols-1 items-start gap-x-4 gap-y-3 lg:grid-cols-2 xl:grid-cols-3">
          <AddNewFdModal isUpdate={isUpdate} setIsUpdate={setIsUpdate} />{" "}
          <Suspense fallback={<CustomLoader />}>
            {deposits.length > 0 &&
              deposits.map((cur, i) => {
                return (
                  <FDCard
                    isUpdate={isUpdate}
                    setIsUpdate={setIsUpdate}
                    key={i}
                    data={cur}
                  />
                );
              })}
          </Suspense>
        </div>
      </div>
    </>
  );
};

export default FDPage;
