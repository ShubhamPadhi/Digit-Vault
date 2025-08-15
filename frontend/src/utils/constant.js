export const checkout_url = "https://checkout.razorpay.com/v1/checkout.js";

export const razorpayCallbackURl = (txn_id) => {
  return `http://localhost:1234/api/v1/amount/payment/${txn_id}`;
};
export const txn_type = {
  fixed_deposit: {
    name: "Fixed Deposit",
    color: "text-violet-400 font-medium",
    "bg-color": "bg-violet-100",
    desc: "A Fix amount you add",
  },
  credit: {
    name: "Credit",
    color: "text-green-400 font-medium",
    "bg-color": "bg-green-200",
    desc: "How much money you credited",
  },
  debit: {
    name: "Debit",
    color: "text-red-400 font-medium",
    "bg-color": "bg-red-100",
    desc: "How much money you withdrawl",
  },
};
export const CARD_TYPE = {
  basic: {
    max: 150,
    min: 0,
    message: "You can withdrawl upto 150 Rs in Basic Card at a time",
  },
  classic: {
    max: 600,
    min: 0,
    message: "You can withdrawl upto 600 Rs in Classic Card at a time",
  },
  platinum: {
    max: 2000,
    min: 0,
    message: "You can withdrawl upto 2000 Rs in Platinum Card at a time",
  },
};
