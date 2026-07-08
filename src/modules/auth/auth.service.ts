import bcrypt from "bcryptjs";
 import jwt from "jsonwebtoken";
 import { PrismaClient } from "@prisma/client";
 import { AppError } from "../../utils/AppError";

 const prisma = new PrismaClient();

 export const registerUser = async (data: any) => {
   const existing = await prisma.user.findUnique({ where: { email: data.email } });
   if (existing) throw new AppError("Email already in use", 400);

   const hashedPassword = await bcrypt.hash(data.password, 10);
   const user = await prisma.user.create({
 	data: { ...data, password: hashedPassword },
   });

   const { password, ...userWithoutPassword } = user;
   return userWithoutPassword;
 };

 export const loginUser = async (email: string, password: string) => {
   const user = await prisma.user.findUnique({ where: { email } });
   if (!user) throw new AppError("Invalid email or password", 401);
   if (user.status === "BANNED") throw new AppError("Your account has been banned", 403);

   const isMatch = await bcrypt.compare(password, user.password);
   if (!isMatch) throw new AppError("Invalid email or password", 401);

   const token = jwt.sign(
 	{ id: user.id, role: user.role },
 	process.env.JWT_SECRET as string,
 	{ expiresIn: process.env.JWT_EXPIRES_IN || "7d" } as any
   );

   const { password: pw, ...userWithoutPassword } = user;
   return { user: userWithoutPassword, token };
 };

 export const getMe = async (userId: string) => {
   const user = await prisma.user.findUnique({ where: { id: userId } });
   if (!user) throw new AppError("User not found", 404);
   const { password, ...userWithoutPassword } = user;
   return userWithoutPassword;
 };
