import { TokenService } from "../../services/token.service.js";
import { User } from "../../modules/users/user.model.js";
import { BcryptService } from "../../services/bcrypt.service.js";

const tokenService =
new TokenService();

const bcryptService =
new BcryptService();

export const authMiddleware =
async (req, res, next) => {

  const authorization =
  req.headers.authorization;

  if (!authorization) {

    return res.json({
      message: "Unauthorized"
    });
  }

  const [flag, value] =
  authorization.split(" ");

  // =========================
  // Bearer Token
  // =========================

  if (flag === "Bearer") {

    try {

      const decoded =
      tokenService.verifyToken(value);

      req.user = decoded;

      next();

    } catch (error) {

      return res.json({
        message: "Invalid Token"
      });
    }
  }

  // =========================
  // Basic Auth
  // =========================

  else if (flag === "Basic") {

    const decodedData =
    Buffer.from(value, "base64")
    .toString();

    const [email, password] =
    decodedData.split(":");

    const user =
    await User.findOne({ email });

    if (!user) {

      return res.json({
        message: "User not found"
      });
    }

    const match =
    await bcryptService.compare(
      password,
      user.password
    );

    if (!match) {

      return res.json({
        message: "Invalid Password"
      });
    }

    req.user = {
      id: user._id,
      email: user.email
    };

    next();
  }

  else {

    return res.json({
      message: "Invalid Auth Type"
    });
  }
};