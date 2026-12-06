import { body,validationResult } from "express-validator";

const registerValidator = [
  body("email")
    .exists()
    .withMessage("E-mail is required")
    .isEmail()
    .withMessage("Invalid Email"),
  body("phone")
    .exists()
    .withMessage("Phone is required")
    .isMobilePhone("en-IN")
    .withMessage("Invalid Phone Number"),
  body("password")
    .exists()
    .withMessage("Password is requried")
    .trim()
    .isLength({ min: 6 })
    .withMessage("Password must be more than 5 characters"),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        message: "Invaild request",
        data: errors.array(),
      });
    }
    next();
  },
];

export default registerValidator