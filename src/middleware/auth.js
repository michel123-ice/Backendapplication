import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export function auth(requiredRole) {
  return (req, res, next) => {
    try {
      const header = req.headers.authorization || "";
      const token = header.startsWith("Bearer ") ? header.slice(7) : null;
      if (!token) return res.status(401).json({ error: "No token" });
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = payload; // { id, role, email, name }
      if (requiredRole && payload.role !== requiredRole)
        return res.status(403).json({ error: "Forbidden" });
      next();
    } catch (e) {
      return res.status(401).json({ error: "Invalid token" });
    }
  };
}