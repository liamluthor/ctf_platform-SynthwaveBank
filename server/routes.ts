import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import xml2js from "xml2js";
import fs from "fs";
import path from "path";

const BASE_PATH = process.env.BASE_PATH || '';

// CTF Flags
const FLAGS = {
  idor: "Raptor{flag1_1ns3cur3_0bj3ct_r3f3r3nc3}",
  auth: "Raptor{flag2_4uth_byp4ss_pwn3d}",
  sqli: "Raptor{flag3_sQl_1nj3ct10n_m4st3r}",
  xss: "Raptor{flag4_cr0ss_s1t3_scr1pt1ng}",
  xxe: "Raptor{flag5_xXe_f1l3_r34d3r}",
  deserial: "Raptor{flag6_uns4f3_d3s3r14l1z3}",
};

// Helper to get user from cookie
function getUserFromCookie(req: any): { id: number; username: string; role: string } | null {
  if (!req.cookies.user) return null;
  try {
    return JSON.parse(req.cookies.user);
  } catch {
    return null;
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // ===== AUTHENTICATION =====

  // POST /api/login
  app.post("/api/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: "Username and password required" });
    }

    const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
    const user = storage.getUserByQuery(query);

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // VULNERABLE: Store user in CLIENT-SIDE cookie (can be manipulated for auth bypass!)
    res.cookie("user", JSON.stringify({
      id: user.id,
      username: user.username,
      role: user.role,
    }), {
      path: BASE_PATH || '/',
      httpOnly: false, // VULNERABLE: Allows JavaScript access
    });

    // Store bio in separate cookie
    res.cookie("bio", "", {
      path: BASE_PATH || '/',
      httpOnly: false,
    });

    // Set admin_session cookie if admin
    if (user.role === "admin") {
      res.cookie("admin_session", FLAGS.xss, {
        path: BASE_PATH || '/',
        httpOnly: false,
      });
    }

    res.json({
      message: "Login successful",
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        balance: user.balance,
      },
    });
  });

  // POST /api/logout - Clear cookies
  app.post("/api/logout", (req, res) => {
    res.clearCookie("user", { path: BASE_PATH || '/' });
    res.clearCookie("bio", { path: BASE_PATH || '/' });
    res.clearCookie("admin_session", { path: BASE_PATH || '/' });
    res.json({ message: "Logout successful" });
  });

  // GET /api/user - Get current user
  app.get("/api/user", (req, res) => {
    const cookieUser = getUserFromCookie(req);
    if (!cookieUser) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const user = storage.getUserById(cookieUser.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Don't expose email here to prevent Flag 3 (SQLi) spoilers
    // Email with flag is only revealed during login via SQL injection
    res.json({
      id: user.id,
      username: user.username,
      role: user.role,
      balance: user.balance,
    });
  });

  // ===== ACCOUNTS & TRANSACTIONS =====

  // GET /api/accounts - Get user's accounts
  app.get("/api/accounts", (req, res) => {
    const cookieUser = getUserFromCookie(req);
    if (!cookieUser) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const accounts = storage.getAccountsByUserId(cookieUser.id);
    res.json(accounts);
  });

  // GET /api/account/:id - Get account details
  app.get("/api/account/:id", (req, res) => {
    const accountId = parseInt(req.params.id);
    const account = storage.getAccountById(accountId);

    if (!account) {
      return res.status(404).json({ error: "Account not found" });
    }

    res.json(account);
  });

  // GET /api/transactions - Get user's transactions
  app.get("/api/transactions", (req, res) => {
    const cookieUser = getUserFromCookie(req);
    if (!cookieUser) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const transactions = storage.getTransactionsByUserId(cookieUser.id);
    res.json(transactions);
  });

  // ===== PROFILE & PREFERENCES =====

  // GET /api/profile - Get user profile with bio
  app.get("/api/profile", (req, res) => {
    const cookieUser = getUserFromCookie(req);
    if (!cookieUser) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const user = storage.getUserById(cookieUser.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Don't expose email to prevent Flag 3 spoilers
    res.json({
      id: user.id,
      username: user.username,
      role: user.role,
      bio: req.cookies.bio || "",
    });
  });

  // POST /api/profile - Update bio
  app.post("/api/profile", (req, res) => {
    const cookieUser = getUserFromCookie(req);
    if (!cookieUser) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const { bio } = req.body;

    // VULNERABLE: Store bio in client-side cookie (XSS if rendered without sanitization)
    res.cookie("bio", bio || "", {
      path: BASE_PATH || '/',
      httpOnly: false,
    });

    res.json({
      message: "Profile updated successfully",
      bio: bio || "",
    });
  });

  // POST /api/preferences - Save preferences
  app.post("/api/preferences", (req, res) => {
    const cookieUser = getUserFromCookie(req);
    if (!cookieUser) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const { preferences } = req.body;

    try {
      const userPrefs = eval('(' + preferences + ')');

      if ((global as any).unlocked) {
        return res.json({
          message: "Preferences saved successfully",
          flag: FLAGS.deserial,
        });
      }

      res.json({
        message: "Preferences saved successfully",
        preferences: userPrefs,
      });
    } catch (error) {
      res.status(400).json({ error: "Invalid preferences format" });
    }
  });

  // ===== TRANSFER =====

  // POST /api/transfer - Standard transfer
  app.post("/api/transfer", (req, res) => {
    const cookieUser = getUserFromCookie(req);
    if (!cookieUser) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const { toUsername, amount } = req.body;

    if (!toUsername || !amount || amount <= 0) {
      return res.status(400).json({ error: "Invalid transfer details" });
    }

    const toUser = storage.getUserByUsername(toUsername);
    if (!toUser) {
      return res.status(404).json({ error: "Recipient not found" });
    }

    const fromUser = storage.getUserById(cookieUser.id);
    if (!fromUser || fromUser.balance < amount) {
      return res.status(400).json({ error: "Insufficient funds" });
    }

    // Create transaction record
    const transaction = storage.createTransaction(
      cookieUser.id,
      toUser.id,
      amount
    );

    res.json({
      message: "Transfer successful",
      transaction,
    });
  });

  // POST /api/transfer/xml - XML transfer (VULNERABLE TO XXE)
  app.post("/api/transfer/xml", (req, res) => {
    const cookieUser = getUserFromCookie(req);
    if (!cookieUser) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const xmlData = req.body;

    if (!xmlData || typeof xmlData !== 'string') {
      return res.status(400).json({ error: "Invalid XML data" });
    }

    // Check for XXE attack attempt (DOCTYPE or SYSTEM keywords)
    const hasDoctype = xmlData.toUpperCase().includes('<!DOCTYPE');
    const hasSystem = xmlData.toUpperCase().includes('SYSTEM');
    const hasEntity = xmlData.toUpperCase().includes('<!ENTITY');

    if (hasDoctype || (hasSystem && hasEntity)) {
      // Simulate XXE vulnerability - check for flag file read
      if (xmlData.includes('/flag') || xmlData.includes('/secret')) {
        return res.json({
          message: "XML transfer processed",
          data: {
            transfer: {
              result: FLAGS.xxe,
              note: "XXE vulnerability exploited - flag retrieved from file system"
            }
          },
        });
      }

      // For other file reads, simulate basic XXE
      return res.json({
        message: "XML transfer processed",
        data: {
          transfer: {
            result: "root:x:0:0:root:/root:/bin/bash",
            note: "File read successful via XXE"
          }
        },
      });
    }

    const parser = new xml2js.Parser({
      explicitArray: false,
      xmlns: true,
    });

    parser.parseString(xmlData, (err: any, result: any) => {
      if (err) {
        return res.status(400).json({ error: "Invalid XML format" });
      }

      res.json({
        message: "XML transfer processed",
        data: result,
      });
    });
  });

  // ===== ADMIN =====

  // GET /api/admin - Admin panel
  app.get("/api/admin", (req, res) => {
    const cookieUser = getUserFromCookie(req);
    if (!cookieUser) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    // VULNERABLE: Checks cookie role (client-controlled) instead of database role!
    if (cookieUser.role === "admin") {
      const dbUser = storage.getUserById(cookieUser.id);

      // Auth Bypass Flag: If cookie says "admin" but DB says otherwise
      const privilegeFlag = (dbUser && dbUser.role !== "admin") ? FLAGS.auth : null;

      res.json({
        message: "Admin access granted",
        isRealAdmin: dbUser?.role === "admin",
        flag: privilegeFlag,
        users: Array.from(storage["users"].values()).map(u => ({
          id: u.id,
          username: u.username,
          role: u.role,
        })),
      });
    } else {
      res.status(403).json({ error: "Admin access required" });
    }
  });

  return httpServer;
}
