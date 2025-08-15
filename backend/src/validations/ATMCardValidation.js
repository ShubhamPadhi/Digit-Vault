const { body, param } = require("express-validator");
const { CARD_TYPE } = require("../utils/constant");

class ATMCardValidation {
  static atmId = [
    param("id")
      .notEmpty()
      .withMessage("ID is required")
      .isMongoId()
      .withMessage("ATM ID should be a valid MongoDB ID"),
  ];

  static withdrawlByATM = [
    body("pin")
      .notEmpty()
      .withMessage("PIN is required")
      .isLength({ min: 4, max: 4 })
      .withMessage("PIN should be exactly 4 digits"),
    body("amount").isNumeric().notEmpty().withMessage("Amount is Required"),
  ];

  static addNewATM = [
    body("account")
      .notEmpty()
      .withMessage("Account number is required")
      .isMongoId()
      .withMessage("Account should be a valid MongoDB ID"),
    body("pin")
      .notEmpty()
      .withMessage("PIN is required")
      .isLength({ min: 4, max: 4 })
      .withMessage("PIN should be exactly 4 digits"),
    body("card_type")
      .notEmpty()
      .withMessage("Card type is required")
      .isIn(Object.keys(CARD_TYPE))
      .withMessage("Select Valid Card Type"),
  ];
}

module.exports = ATMCardValidation;
