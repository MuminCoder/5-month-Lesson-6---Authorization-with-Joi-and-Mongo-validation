import { jwtService } from "../lib/jwt.js";
import UserModel from "../model/User.model.js";
import { ClientError, globalError } from "shokhijakhon-error-handler";
import { registerValidator } from "../utils/validator.js";
import { loginValidator } from "../utils/validator.js";
import { HashService } from "../lib/hash.js";

export default {
    REGISTER: async function(req, res) {
        try {
            let newUser = req.body;

            let validate = await registerValidator.validateAsync(newUser, {abortEarly: false});
            if (validate.error) throw new ClientError(validate.error.message, 400);

            let hashedPassword = await HashService.hashPassword(newUser.password);
            newUser.password = hashedPassword;

            let newUserInsert = await UserModel(newUser);
            await newUserInsert.save();

            return res.status(201).json({message: "User registered successfully"})
        } catch(err) {
            return globalError(err, res)
        }
    },
    LOGIN: async function (req, res) {
        try {
            let { email, password } = req.body;
            await loginValidator.validateAsync({ email, password });
            let user = await UserModel.findOne({ email });
            if (!user) {
                throw new ClientError("Invalid email or password", 401);
            }
            let isMatch = await HashService.comparePasswords(password, user.password);
            if (!isMatch) {
                throw new ClientError("Invalid email or password", 401);
            }
            let token = jwtService.createToken({ id: user._id, email: user.email });

            return res.json({ 
                message: "Logged in successfully !", 
                token: token 
            });

        } catch(err) {
            return globalError(err, res);
        }
    }
}