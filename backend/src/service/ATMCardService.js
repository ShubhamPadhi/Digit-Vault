const { ATMmodel } = require("../models/ATMCard.model");
const { AccountModel } = require("../models/Account.model");
const { UserModel } = require("../models/User.model");
const ApiError = require("../utils/ApiError");
const { default: random } = require("random-int");
const { Account_LIMIT, CARD_TYPE } = require("../utils/constant");
const { TransactionModel } = require("../models/Transactions.model");
class ATMCardService {
  static AddNewCard = async (user, body) => {
    const exist_atm = await ATMmodel.findOne({
      account: body.account,
      card_type: body.card_type,
    });

    if (exist_atm) {
      throw new ApiError(400, "ATM Card already exists for this account");
    }

    const generateATMNO = () => {
      return (
        random(1000, 9999) +
        "" +
        random(1000, 9999) +
        "" +
        random(1000, 9999) +
        "" +
        random(1000, 9999)
      );
    };
    const cvv_no = random(100, 999);
    const date = new Date();
    date.setMonth(date.getMonth() + 6);
    const expiry = date;

    await ATMmodel.create({
      account: body.account,
      card_no: generateATMNO(),
      card_type: body.card_type,
      cvv: cvv_no,
      pin: body.pin,
      expiry: expiry,
      user,
    });
    return {
      msg: "Card Created Successfully",
    };
  };

  static getATMById = async (user, id) => {
    const atmCard = await ATMmodel.findById(id).select("-pin -user -account");
    return atmCard;
  };

  static withdrawlByATM = async (user, id, body) => {
    const user_exist = await UserModel.findById(user);
    const amount_req = Number(body.amount);
    if (!user_exist) {
      throw new ApiError(401, "Invalid User");
    }

    const atm_details = await ATMmodel.findById(id);
    if (!atm_details) {
      throw new ApiError(404, "Details Not Found");
    }
    const account = await AccountModel.findById(atm_details.account);

    if (!account) {
      throw new ApiError(400, "Account Not Found");
    }
    if (parseInt(body.pin) !== atm_details.pin) {
      await TransactionModel.create({
        type: "debit",
        account: account._id,
        user: user,
        isSuccess: false,
        amount: amount_req,
        remark: `Entered Invalid PIN`,
      });
      throw new ApiError(401, "Invalid PIN");
    }

    // const amount_req = Number(body.amount);
    if (account.acc_type === "current") {
      if (account.amount <= Account_LIMIT.current) {
        await TransactionModel.create({
          type: "debit",
          account: account._id,
          user: user,
          isSuccess: false,
          amount: amount_req,
          remark: `amount not withdrawal insufficient balance`,
        });
        throw new ApiError(400, "Insufficient Balance by Limit");
      }
    }
    if (amount_req >= account.amount) {
      await TransactionModel.create({
        type: "debit",
        account: account._id,
        user: user,
        isSuccess: false,
        amount: amount_req,
        remark: `amount not withdrawal insufficient balance`,
      });
      throw new ApiError(400, "Insufficient Balance");
    }

    switch (atm_details.card_type) {
      case "basic":
        if (amount_req < CARD_TYPE.basic.min) {
          throw new ApiError(400, "Amount is Minimum");
        }
        if (amount_req > CARD_TYPE.basic.max) {
          throw new ApiError(400, "Amount is Maximum");
        }
        break;
      case "classic":
        if (amount_req < CARD_TYPE.classic.min) {
          throw new ApiError(400, "Amount is Minimum");
        }
        if (amount_req > CARD_TYPE.classic.max) {
          throw new ApiError(400, "Amount is Maximum");
        }
        break;
      case "platinum":
        if (amount_req < CARD_TYPE.platinum.min) {
          throw new ApiError(400, "Amount is Minimum");
        }
        if (amount_req > CARD_TYPE.platinum.max) {
          throw new ApiError(400, "Amount is Maximum");
        }
        break;
      default:
        throw new ApiError(400, "Invalid Card Type");
        break;
    }

    await AccountModel.findByIdAndUpdate(account._id, {
      amount: account.amount - amount_req,
    });

    await TransactionModel.create({
      type: "debit",
      account: account._id,
      user: user,
      isSuccess: true,
      amount: amount_req,
      remark: `amount withdrawl  ${amount_req}`,
    });
    return {
      msg: "Withdrawal Successful",
    };
  };
}
module.exports = ATMCardService;
