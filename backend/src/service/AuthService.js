const { UserModel } = require("../models/User.model");
const ApiError = require("../utils/ApiError");
const bcryptjs = require("bcryptjs");
const JWTService = require("../utils/JwtService");
const { AccountModel } = require("../models/Account.model");
const { TransactionModel } = require("../models/Transactions.model");
const { FixDepositModel } = require("../models/FixDeposit.model");
const { ATMmodel } = require("../models/ATMCard.model");
class AuthService {
  static async loginUser(body) {
    // return {
    //   msg: "Login Route",
    // };
    const { email, password } = body;
    const check_exist = await UserModel.findOne({ email });
    if (!check_exist) {
      throw new ApiError(400, "No account Found");
    }
    const isMatch = await bcryptjs.compare(password, check_exist.password);
    if (!isMatch) {
      throw new ApiError(400, "Invalid Credentials");
    }

    const token = JWTService.generateToken(check_exist._id);

    return {
      msg: "Login Success",
      token: token,
    };
  }

  static async registerUser(body) {
    const { name, email, password, acc_type } = body;

    const check_exist = await UserModel.findOne({ email: email.toLowerCase() });

    if (check_exist) {
      throw new ApiError(400, "Email Already Exist");
    }
    const user = await UserModel.create({
      name,
      email,
      password,
      acc_type,
    });

    const acc = await AccountModel.create({
      user: user._id,
      amount: 0,
      acc_type: acc_type,
    });
    await TransactionModel.create({
      user: user._id,
      account: acc._id,
      amount: 0,
      type: "credit",
      isSuccess: true,
      remark: "Account Opening !",
    });

    const token = JWTService.generateToken(user._id);

    return {
      msg: "Register Success",
      token: token,
    };
  }

  static async profileUser(user) {
    const userData = await UserModel.findById(user).select(
      "name email acc_type createdAt -_id"
    );
    const profile_obj = {};
    const account = await AccountModel.find({ user }).select("_id amount");

    if (!account) {
      const acc = await AccountModel.create({
        user,
        amount: 0,
      });
      await TransactionModel.create({
        account: acc._id,
        amount: 0,
        type: "credit",
        isSuccess: true,
        remark: "Account Opening !",
        user: user._id,
      });
      profile_obj["account_no"] = [
        {
          _id: acc._id,
          amount: acc.amount,
        },
      ];
      //profile_obj["amount"] = acc.amount;
    }

    profile_obj["account_no"] = account;
    profile_obj["fd_amount"] = 0;
    //profile_obj["amount"] = account.amount;
    const fixDeposits = await FixDepositModel.find({ user, isClaimed: false });

    if (fixDeposits.length > 0) {
      const fd_amount = await Promise.resolve(
        fixDeposits
          .map((cur, i) => {
            return cur.amount;
          })
          .reduce((pre, cur, i) => {
            return pre + cur;
          })
      );

      profile_obj["fd_amount"] = fd_amount;
    }

    const atms = await ATMmodel.find({ user }).select("_id card_type");

    if (!userData) {
      throw new ApiError(401, "Profile Not Found");
    }
    return { ...userData.toObject(), ...profile_obj, atms };
  }
}

module.exports = AuthService;
