const { body } = require("express-validator");
const { param } = require("express-validator");
class FixDepositValidation {
  static FD_id = [
    param("id")
      .notEmpty()
      .withMessage("ID is required")
      .isMongoId()
      .withMessage("Provide a valid Mongo ID"),
  ];

  static AddNewFD = [
    body("apply_for").notEmpty().withMessage("Purpose is Required"),
    body("amount")
      .isNumeric()
      .withMessage("Amount should be number")
      .notEmpty()
      .withMessage("Amount is Required"),
    body("account")
      .isMongoId()
      .withMessage("Account number should be a valid MongoId")
      .notEmpty()
      .withMessage("Account is Required"),
  ];
}

module.exports = FixDepositValidation;
