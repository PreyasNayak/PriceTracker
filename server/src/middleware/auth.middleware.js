
import jwt from "jsonwebtoken";

const protect = (req, res, next) => {
  try {
    const token = req.cookies?.pricetracker_token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Please log in to access this resource"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.userId = decoded.sub;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token"
    });
  }
};

export default protect;
