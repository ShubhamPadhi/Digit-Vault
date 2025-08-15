const { AccountModel } = require("../models/Account.model");
const { FixDepositModel } = require("../models/FixDeposit.model");
const { TransactionModel } = require("../models/Transactions.model");
const ApiError = require("../utils/ApiError");
const { Account_LIMIT } = require("../utils/constant");

class FixDepositService {
  static async AddNewFD(body, user) {
    const existAccount = await AccountModel.findById(body.account);
    if (!existAccount) {
      throw new ApiError(404, "Account Not Found");
    }

    if (parseInt(body.amount) >= existAccount.amount) {
      throw new ApiError(400, "Insufficient Balance Please Add Money");
    }
    if (existAccount.acc_type === "current") {
      if (existAccount.amount <= Account_LIMIT.current) {
        throw new ApiError(400, "Insufficient Balance");
      }
    }
    const interest_amount = parseInt(body.amount) * (0.5 / 100);
    await FixDepositModel.create({
      account: body.account,
      amount: parseInt(body.amount),
      apply_for: body.apply_for,
      user: user,
      remark: `Fund Deposit ₹${body.amount}`,
      interest_amount: interest_amount,
    });

    await TransactionModel.create({
      account: body.account,
      amount: parseInt(body.amount),
      isSuccess: true,
      type: "fixed_deposit",
      user: user,
      remark: `Fund Deposit ₹${body.amount}`,
    });
    await AccountModel.findByIdAndUpdate(existAccount._id, {
      amount: existAccount.amount - parseInt(body.amount),
    });

    return {
      msg: "Fund Deposit Success",
    };
  }
  static async getAllFD(user) {
    const fix_deposits = await FixDepositModel.find({
      user,
      isClaimed: false,
    }).select("_id apply_for amount isClaimed date");

    return fix_deposits;
  }

  static async getFDById(user, id) {
    const foundFD = await FixDepositModel.findOne({
      user,
      _id: id,
      isClaimed: false,
    });
    if (!foundFD) {
      throw new ApiError(404, "FD Not Found");
    }
    const interest_amount_per_day = Number(foundFD.amount * (0.5 / 100));
    const currentDate = new Date();
    const depositDate = new Date(foundFD.date);
    const day = Math.ceil((currentDate - depositDate) / (1000 * 60 * 60 * 24));
    const totalamount = interest_amount_per_day * day;
    return { ...foundFD.toObject(), interest_amount_per_day, totalamount };
  }

  static async ClaimFDbyId(user, id) {
    const foundFD = await FixDepositModel.findOne({
      user,
      _id: id,
      isClaimed: false,
    });
    if (!foundFD) {
      throw new ApiError(404, "FD Not Found");
    }
    const interest_amount_per_day = Number(foundFD.amount * (0.5 / 100));
    const currentDate = new Date();
    const depositDate = new Date(foundFD.date);
    const day = Math.ceil((currentDate - depositDate) / (1000 * 60 * 60 * 24));
    const totalamount = interest_amount_per_day * day;

    const totalClaimAmount = foundFD.amount + totalamount;

    await TransactionModel.create({
      account: foundFD.account,
      amount: parseFloat(totalClaimAmount),
      isSuccess: true,
      type: "fixed_deposit",
      user: user,
      remark: `Fund Claimed ₹${totalClaimAmount}`,
    });
    const existAccount = await AccountModel.findById(foundFD.account);

    await AccountModel.findByIdAndUpdate(existAccount._id, {
      amount: existAccount.amount + parseFloat(totalClaimAmount),
    });

    await FixDepositModel.findByIdAndUpdate(id, {
      isClaimed: true,
      claimed_date: Date.now(),
    });

    return {
      msg: "FD Claimed",
    };
  }
}

module.exports = FixDepositService;
