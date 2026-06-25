import prisma from "../prismaClient.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { backendLogger } from "../Config/logger.js";

// Login user
export const login = async (req, res) => {
  const { EmpCode, Password } = req.body;

  try {
    // Find user by EmpCode
    const user = await prisma.m_UserMaster.findUnique({
      where: { EmpCode },
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Check if user is active
    if (user.IsActive !== 1) {
      return res.status(403).json({ message: "User is inactive" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(Password, user.Password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Create JWT
    const token = jwt.sign(
      { userId: user.UserId, roleId: user.RoleId, name: user.EmpCode},
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
   

    res.json({
      token,
      user: {
        userId: user.UserId,
        empCode: user.EmpCode,
        empName: user.EmpName,
        roleId: user.RoleId,
        email: user.Email,
      },
    });
  } catch (err) {
    console.error(err);
    backendLogger.error("Failed to Authenticate", { stack: err.stack });
    res.status(500).json({ message: "Server error" });
  }
};
