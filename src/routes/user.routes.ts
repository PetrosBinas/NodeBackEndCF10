import { Router } from "express";
import * as userCtrl from "../controllers/user.controller";
import { validate } from "../middlewares/validate.middleware";
import { createUserSchema, updateUserSchema } from "../validators/user.validator";
import { validateEmail } from "../middlewares/validateEmail.middleware";
import { authenticate } from "../middlewares/auth.middleware";
import { hasAdminRole } from "../middlewares/user.middleware";
const router = Router();


/**
 * @openapi
 * /users:
 *  get:
 *      summary: Return all users from my mongo db
 *      tags: [Users]
 *      responses:
 *          200:
 *              description: Returns array of users
 */
router.get("/", userCtrl.getAll);

/**
 * @openapi
 * /users/email/{email}:
 *  get:
 *      summary: Find and return a user by email
 *      tags: [Users]
 *      parameters:
 *        - in: path
 *          name: email
 *          required: true
 *          schema:
 *              type: string
 *      responses:
 *          200:
 *              description: Returns a user by email
 *          404:
 *              description: Returns user not found
 */
router.get("/email/:email", validateEmail(), userCtrl.getOneByEmail);

/**
 * @openapi
 * /users:
 *  post:
 *      summary: Creates a new user
 *      tags: [User]
 *      security:
 *          - bearerAuth: []
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          username:
 *                              type: string
 *                          password:
 *                              type: string
 *                          firstname:
 *                              type: string
 *                          lastname:
 *                              type: string
 *                          email:
 *                              type: string
 *      responses:
 *          201:
 *              description: User Created
 */
router.post("/", authenticate, hasAdminRole, validate(createUserSchema), userCtrl.create);

/**
 * @openapi
 * /users/{username}:
 *  put:
 *      summary: Update User
 *      tags: [Users]
 *      security:
 *          - bearerAuth: []
 *      parameters:
 *        - in: path
 *          name: username
 *          required: true
 *          schema:
 *              type: string
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          username:
 *                              type: string
 *                          password:
 *                              type: string
 *                          firstname:
 *                              type: string
 *                          lastname:
 *                              type: string
 *                          email:
 *                              type: string
 *      responses:
 *          200:
 *              description: User Updated
 */
router.put("/:username", authenticate, hasAdminRole, validate(updateUserSchema), userCtrl.update);

/**
 * @openapi
 * /users/{username}:
 *  delete:
 *      summary: Delete User
 *      tags: [Users]
 *      security:
 *        - bearerAuth: []
 *      parameters:
 *        - in: path
 *          name: username
 *          required: true
 *          schema:
 *              type: string
 *      responses:
 *          200:
 *              description: User Deleted
 *          404:
 *              description: User not Found
 */
router.delete("/:username", authenticate, hasAdminRole, userCtrl.remove);


export default router;