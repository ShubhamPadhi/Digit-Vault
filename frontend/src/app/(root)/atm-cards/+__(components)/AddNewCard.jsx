"use client";
import { useMainContext } from "@/context/MainContext";
import { Dialog, Transition } from "@headlessui/react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Fragment, useState } from "react";
import { GoPlus } from "react-icons/go";
import { IoClose } from "react-icons/io5";
import * as yup from "yup";
import { toast } from "react-toastify";
import { CARD_TYPE } from "@/utils/constant";
import CustomAuthButton from "@/components/reusable/CustomAuthButton";
import { axiosClient } from "@/utils/AxiosClient";
export default function AddNewCardDialog() {
  let [isOpen, setIsOpen] = useState(true);
  const { user, fetchUserProfile } = useMainContext();
  const [loading, setLoading] = useState(false);
  //console.log(user);
  const Types = Object.keys(CARD_TYPE);
  function closeModal() {
    setIsOpen(false);
  }

  function openModal() {
    setIsOpen(true);
  }
  const validationSchema = yup.object({
    account: yup.string().required("Account is required"),
    card_type: yup
      .string()
      .required("Choose Valid Card Type")
      .oneOf(Object.keys(CARD_TYPE), "Choose Valid Card Type"),

    pin: yup
      .string()
      .required("Pin is required")
      .min(4, "Pin must be exactly 4 digits")
      .max(4, "Equal to 4 digits"),
  });

  const initialValues = {
    account: "",
    card_type: "",
    pin: "",
  };

  const onSubmitHandler = async (values, { resetForm }) => {
    try {
      setLoading(true);
      const response = await axiosClient.post("/atm-card/add-new", values, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      });
      const data = await response.data;
      //console.log(data);
      toast.success(data.msg);
      await fetchUserProfile();
      resetForm();
    } catch (error) {
      toast.error(error.response.data.msg || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="rounded-md w-1/2 px-6 py-2 bg-rose-600 text-white flex items-center justify-center gap-x-2 outline-none border-none cursor-pointer"
      >
        <span>Add New</span> <GoPlus />
      </button>

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/25" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <Dialog.Title
                    as="div"
                    className="text-lg font-medium leading-6 text-gray-900 flex items-center justify-between"
                  >
                    <h3>Add New ATM</h3>
                    <button
                      onClick={closeModal}
                      className="p-2 text-2xl text-rose-700 bg-rose-50 rounded-full outline-none border-none cursor-pointer"
                    >
                      <IoClose />
                    </button>
                  </Dialog.Title>
                  <div className="mt-2">
                    <div className="w-full flex justify-center items-center py-3 ">
                      <img src="/Logo1.png" alt="" className="w-1/2 mx-auto " />
                    </div>

                    <Formik
                      initialValues={initialValues}
                      validationSchema={validationSchema}
                      onSubmit={onSubmitHandler}
                    >
                      {({ values, handleSubmit }) => (
                        <form onSubmit={handleSubmit} className="py-4">
                          <div className="mb-3">
                            <label htmlFor="account">Account No.</label>
                            <Field
                              name="account"
                              id="account"
                              as="select"
                              className="w-full p-2 border border-rose-500 rounded outline-none px-2"
                            >
                              {user &&
                              user.account_no &&
                              user.account_no.length > 0 ? (
                                <>
                                  <option value="">Select</option>
                                  {user.account_no.map((cur, i) => {
                                    return (
                                      <option
                                        key={i}
                                        className=""
                                        value={cur._id}
                                      >{`${cur._id} - ₹${cur.amount} `}</option>
                                    );
                                  })}
                                </>
                              ) : (
                                <option value="">No Account Have</option>
                              )}
                            </Field>
                            <ErrorMessage
                              className="text-red-500"
                              component={"p"}
                              name="account"
                            />
                          </div>
                          <div className="mb-3">
                            <label htmlFor="card_type">Card Type</label>
                            <Field
                              as="select"
                              className="w-full py-2 border border-rose-500 rounded outline-none px-2"
                              name="card_type"
                              id="card_type"
                            >
                              {" "}
                              {Types && Types.length > 0 ? (
                                <>
                                  <option value="">Select</option>
                                  {Types.map((cur, i) => {
                                    return (
                                      <option key={i} className="" value={cur}>
                                        {cur}
                                      </option>
                                    );
                                  })}
                                </>
                              ) : (
                                <option value="">No Card Type here</option>
                              )}
                            </Field>
                            <ErrorMessage
                              className="text-red-500"
                              component={"p"}
                              name="card_type"
                            />
                          </div>
                          <div className="mb-3">
                            <label htmlFor="pin">PIN</label>
                            <Field
                              type="text"
                              id="pin"
                              name="pin"
                              className="w-full py-2 px-3 rounded-md border outline-none border-rose-500 "
                              placeholder="PIN Number"
                              onInput={(e) => {
                                e.target.value = e.target.value.replace(
                                  /\D/g,
                                  ""
                                );
                              }}
                            />
                            <ErrorMessage
                              className="text-red-500"
                              component={"p"}
                              name="pin"
                            />
                          </div>
                          <div className="mb-3">
                            <CustomAuthButton
                              isLoading={loading}
                              text={"Add New"}
                            />
                          </div>
                        </form>
                      )}
                    </Formik>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
