"use client";
import { axiosClient } from "@/utils/AxiosClient";
import React, { useState } from "react";
import * as yup from "yup";
import Link from "next/link";

import { Formik, Form, ErrorMessage, Field } from "formik";
import { toast } from "react-toastify";
import CustomAuthButton from "@/components/reusable/CustomAuthButton";
import { useMainContext } from "@/context/MainContext";
import { useRouter } from "next/navigation";
const LoginPage = () => {
  // const [states, setStates] = useState();

  // const onChangeHandler = (e) => {
  //   setStates({ ...states, [e.target.name]: e.target.value });
  // };

  const [loading, setLoading] = useState(false);
  const { fetchUserProfile } = useMainContext();
  const router = useRouter();
  const initialValues = {
    email: "",
    password: "",
  };

  const validationSchema = yup.object({
    email: yup
      .string()
      .email("Email must be valid")
      .required("Email is Required"),
    password: yup.string().required("Password is required"),
  });
  const onSubmitHandler = async (values, helpers) => {
    try {
      setLoading(true);

      const response = await axiosClient.post("/auth/login", values);
      const data = await response.data;

      toast.success(data.msg);

      localStorage.setItem("token", data.token);
      await fetchUserProfile();
      router.push("/");
      helpers.resetForm();
    } catch (error) {
      console.log(error.message);
      toast.error(error.response.data.msg || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className=" w-full max-w-6xl flex items-stretch border shadow-lg rounded-lg overflow-hidden">
          <div className="hidden lg:flex w-1/2 bg-gray-100 items-center justify-center">
            <img
              src="/Banking.png"
              className="max-h-[400px] w-auto object-contain"
              alt=""
            />
          </div>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmitHandler}
          >
            <Form className=" w-full lg:w-1/2 px-8 py-10 bg-white ">
              <div className="mb-3">
                <Field
                  type="text"
                  name="email"
                  className="w-full py-3 px-3 rounded border outline-none"
                  placeholder="Enter Your Email"
                />
                <ErrorMessage
                  name="email"
                  className="text-red-500"
                  component={"p"}
                />
              </div>
              <div className="mb-3">
                <Field
                  type="text"
                  name="password"
                  className="w-full py-3 px-3 rounded border outline-none"
                  placeholder="Enter Your Password"
                />
                <ErrorMessage
                  name="password"
                  className="text-red-500"
                  component={"p"}
                />
              </div>

              <div className="mb-3">
                <CustomAuthButton
                  isLoading={loading}
                  text={"Login"}
                  type="submit"
                />
              </div>
              <div className="mb-3 text-right">
                <p className="text-sm font-medium">
                  Don't Have An Account ?{" "}
                  <Link
                    href={"/register"}
                    className="text-red-600 hover:underline"
                  >
                    Register
                  </Link>{" "}
                </p>
              </div>
            </Form>
          </Formik>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
