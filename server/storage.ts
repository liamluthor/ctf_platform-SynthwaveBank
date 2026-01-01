import { type User, type Account, type Transaction } from "@shared/schema";
import Database from "better-sqlite3";

export interface IStorage {
  // Users
  getUserById(id: number): User | undefined;
  getUserByUsername(username: string): User | undefined;
  getUserByQuery(query: string): User | undefined;

  // Accounts
  getAccountById(id: number): Account | undefined;
  getAccountsByUserId(userId: number): Account[];

  // Transactions
  getTransactionsByUserId(userId: number): Transaction[];
  createTransaction(fromUser: number | null, toUser: number | null, amount: number): Transaction;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private accounts: Map<number, Account>;
  private transactions: Map<number, Transaction>;
  private userIdCounter: number = 1;
  private accountIdCounter: number = 1;
  private transactionIdCounter: number = 1;
  private db: Database.Database;

  constructor() {
    this.users = new Map();
    this.accounts = new Map();
    this.transactions = new Map();

    // Initialize SQLite database for vulnerable SQL injection
    this.db = new Database(":memory:");
    this.initDatabase();
    this.seedData();
  }

  private initDatabase() {
    this.db.exec(`
      CREATE TABLE users (
        id INTEGER PRIMARY KEY,
        username TEXT NOT NULL,
        password TEXT NOT NULL,
        email TEXT NOT NULL,
        role TEXT NOT NULL,
        balance INTEGER NOT NULL
      )
    `);
  }

  private seedData() {
    const admin: User = {
      id: 1,
      username: "admin",
      password: "admin123",
      email: "Raptor{flag3_sQl_1nj3ct10n_m4st3r}",
      role: "admin",
      balance: 999999,
    };
    this.users.set(1, admin);

    const john: User = {
      id: 2,
      username: "john",
      password: "password123",
      email: "john@email.com",
      role: "user",
      balance: 5000,
    };
    this.users.set(2, john);

    const jane: User = {
      id: 3,
      username: "jane",
      password: "pass456",
      email: "jane@email.com",
      role: "user",
      balance: 3000,
    };
    this.users.set(3, jane);

    this.userIdCounter = 4;

    // Also insert into SQLite for vulnerable queries
    const insert = this.db.prepare('INSERT INTO users VALUES (?, ?, ?, ?, ?, ?)');
    insert.run(1, 'admin', 'admin123', 'Raptor{flag3_sQl_1nj3ct10n_m4st3r}', 'admin', 999999);
    insert.run(2, 'john', 'password123', 'john@email.com', 'user', 5000);
    insert.run(3, 'jane', 'pass456', 'jane@email.com', 'user', 3000);

    const adminAccount: Account = {
      id: 1,
      userId: 1,
      accountNumber: "Raptor{flag1_1ns3cur3_0bj3ct_r3f3r3nc3}",
      balance: 999999,
      accountType: "admin",
    };
    this.accounts.set(1, adminAccount);

    const johnAccount: Account = {
      id: 2,
      userId: 2,
      accountNumber: "ACC-1001",
      balance: 5000,
      accountType: "checking",
    };
    this.accounts.set(2, johnAccount);

    const janeAccount: Account = {
      id: 3,
      userId: 3,
      accountNumber: "ACC-1002",
      balance: 3000,
      accountType: "savings",
    };
    this.accounts.set(3, janeAccount);

    this.accountIdCounter = 4;
  }

  getUserById(id: number): User | undefined {
    return this.users.get(id);
  }

  getUserByUsername(username: string): User | undefined {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  getUserByQuery(query: string): User | undefined {
    // VULNERABLE: Direct SQL execution without sanitization
    try {
      const result = this.db.prepare(query).get() as User | undefined;
      return result;
    } catch (error) {
      console.error('SQL Error:', error);
      return undefined;
    }
  }

  getAccountById(id: number): Account | undefined {
    return this.accounts.get(id);
  }

  getAccountsByUserId(userId: number): Account[] {
    return Array.from(this.accounts.values()).filter(
      (account) => account.userId === userId,
    );
  }

  getTransactionsByUserId(userId: number): Transaction[] {
    return Array.from(this.transactions.values())
      .filter((tx) => tx.fromUser === userId || tx.toUser === userId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, 10); // Last 10 transactions
  }

  createTransaction(fromUser: number | null, toUser: number | null, amount: number): Transaction {
    const transaction: Transaction = {
      id: this.transactionIdCounter++,
      fromUser,
      toUser,
      amount,
      timestamp: new Date(),
    };
    this.transactions.set(transaction.id, transaction);
    return transaction;
  }
}

export const storage = new MemStorage();
