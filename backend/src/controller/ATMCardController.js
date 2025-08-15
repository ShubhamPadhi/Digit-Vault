const ATMCardService = require("../service/ATMCardService");

class ATMCardController {
  static addNewCard = async (req, res) => {
    const res_obj = await ATMCardService.AddNewCard(req.user, req.body);
    res.status(201).send(res_obj);
  };

  static getATMById = async (req, res) => {
    const res_obj = await ATMCardService.getATMById(req.user, req.params.id);
    res.status(201).send(res_obj);
  };

  static withdrawlByATM = async (req, res) => {
    const res_obj = await ATMCardService.withdrawlByATM(
      req.user,
      req.params.id,
      req.body
    );
    res.status(201).send(res_obj);
  };
}

module.exports = ATMCardController;
