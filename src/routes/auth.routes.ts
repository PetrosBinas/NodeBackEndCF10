import { Router } from "express";
import * as authCtrl from "../controllers/auth.controller";
import { validate } from "../middlewares/validate.middleware";
import { loginSchema } from "../validators/auth.validator";

const router = Router();

/**
 * @openapi
 * /auth/login:
 *  post:
 *      summary: User Login
 *      tags: [Auth]
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schem:
 *                      type: object
 *                      properties:
 *                          username:
 *                              type: string
 *                          password:
 *                              type: string
 * 
 *      responses:
 *          200:
 *              description: Login Successful, returns JWT
 *          401:
 *              description: Wrong credentials
 */
router.post("/login", validate(loginSchema), authCtrl.login);

router.post("/google-auth", authCtrl.googleLogin);

export default router;