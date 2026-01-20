import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { users, User } from "../data/users";

const SECRET_KEY = process.env.JWT_SECRET || "default_secret";

export const verifyPassword = async (
  password: string,
  hash: string,
): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

export const findUser = (username: string): User | undefined => {
  return users.find((user) => user.username === username);
};

export const attemptLogin = async (
  username: string,
  password: string,
): Promise<{ token: string; user: Omit<User, "password"> }> => {
  const user = findUser(username);

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isPasswordValid = await verifyPassword(password, user.password);

  if (!isPasswordValid) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    { username: user.username, role: user.role },
    SECRET_KEY,
    { expiresIn: "1h" },
  );

  const { password: _password, ...userWithoutPassword } = user;

  return { token, user: userWithoutPassword };
};
