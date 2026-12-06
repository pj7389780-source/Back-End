import { Router } from "express";
import resgisterValidator from "../validators/resgister.validator.js";
import { registerController } from "../controllers/register.controller.js";
const router = Router();

router.post("/register", resgisterValidator, registerController);


export default router;