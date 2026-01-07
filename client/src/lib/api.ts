// API client helper with fetch wrapper

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
}

export interface User {
  id: number;
  username: string;
  role: string;
  balance: number;
  bio?: string;
  // Note: email removed to prevent Flag 3 (SQLi) spoilers
  // Email with flag is only shown during login response
}

export interface Account {
  id: number;
  userId: number;
  accountNumber: string;
  balance: number;
  accountType: string;
}

export interface Transaction {
  id: number;
  fromUser: number | null;
  toUser: number | null;
  amount: number;
  timestamp: string;
}

class ApiClient {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const response = await fetch(`/api${endpoint}`, {
      ...options,
      credentials: 'include', // Include cookies
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Request failed');
    }

    return data;
  }

  // Authentication
  async login(username: string, password: string): Promise<{ user: User }> {
    return this.request('/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
  }

  async logout(): Promise<{ message: string }> {
    return this.request('/logout', {
      method: 'POST',
    });
  }

  async getCurrentUser(): Promise<User> {
    return this.request('/user');
  }

  // Accounts & Transactions
  async getAccounts(): Promise<Account[]> {
    return this.request('/accounts');
  }

  async getAccount(id: number): Promise<Account> {
    return this.request(`/account/${id}`);
  }

  async getTransactions(): Promise<Transaction[]> {
    return this.request('/transactions');
  }

  // Profile & Preferences
  async getProfile(): Promise<User> {
    return this.request('/profile');
  }

  async updateProfile(bio: string): Promise<{ message: string; bio: string }> {
    return this.request('/profile', {
      method: 'POST',
      body: JSON.stringify({ bio }),
    });
  }

  async savePreferences(preferences: string): Promise<{ message: string; flag?: string }> {
    return this.request('/preferences', {
      method: 'POST',
      body: JSON.stringify({ preferences }),
    });
  }

  // Transfer
  async transfer(toUsername: string, amount: number): Promise<{ message: string; transaction: Transaction }> {
    return this.request('/transfer', {
      method: 'POST',
      body: JSON.stringify({ toUsername, amount }),
    });
  }

  async transferXml(xmlData: string): Promise<{ message: string; data: any }> {
    const response = await fetch(`/api/transfer/xml`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/xml',
      },
      body: xmlData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'XML transfer failed');
    }

    return data;
  }

  // Admin
  async getAdminPanel(): Promise<{ message: string; isRealAdmin: boolean; flag: string | null; users: any[] }> {
    return this.request('/admin');
  }
}

export const api = new ApiClient();
