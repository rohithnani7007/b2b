import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 1️⃣ Check header
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    // 2️⃣ Extract token
    const token = authHeader.split(" ")[1];

    // 3️⃣ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    /**
     * EXPECTED TOKEN PAYLOAD:
     * {
     *   id: "mongodb_user_id",
     *   role: "buyer" | "admin"
     * }
     */

    if (!decoded.id) {
      return res.status(401).json({ message: "Invalid token payload" });
    }

    // 4️⃣ Attach user safely
    req.user = {
      id: decoded.id,
      role: decoded.role,
    };

    next();
  } catch (err) {
    console.error("Auth error:", err.message);
    return res.status(401).json({ message: "Invalid token" });
  }
};
