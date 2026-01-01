import { useState, useEffect } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownLeft, Wallet, User, Shield, Activity, CreditCard, Mail } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/lib/auth";
import { api, type Account, type Transaction } from "@/lib/api";
import { Spinner } from "@/components/ui/spinner";

export default function Dashboard() {
  const { user } = useAuth();
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [accountsData, transactionsData] = await Promise.all([
          api.getAccounts(),
          api.getTransactions(),
        ]);
        setAccounts(accountsData);
        setTransactions(transactionsData);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <Spinner className="h-8 w-8 text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user?.username}</p>
            {user?.email && (
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <Mail className="h-3 w-3" /> {user.email}
              </p>
            )}
          </div>
          <div className="flex gap-2">
             <Link href="/transfer">
              <Button className="bg-primary hover:bg-primary/90 shadow-[0_0_10px_rgba(255,0,255,0.3)]">
                <ArrowUpRight className="mr-2 h-4 w-4" /> New Transfer
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-card/50 backdrop-blur border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
              <Wallet className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-display text-white">${user?.balance.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">{accounts.length} active accounts</p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Account Type</CardTitle>
              <User className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-display text-white capitalize">{user?.role}</div>
              <p className="text-xs text-muted-foreground">{user?.username}</p>
            </CardContent>
          </Card>
          
          <Card className="bg-card/50 backdrop-blur border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Security Level</CardTitle>
              <Shield className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-display text-white">High</div>
              <p className="text-xs text-muted-foreground">2FA Enabled</p>
            </CardContent>
          </Card>
          
          <Card className="bg-card/50 backdrop-blur border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-display text-white">{transactions.length}</div>
              <p className="text-xs text-muted-foreground">Recent transactions</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Links & Accounts */}
        <div className="grid gap-8 md:grid-cols-3">
          <Card className="md:col-span-2 bg-card/30 border-white/10">
            <CardHeader>
              <CardTitle>Accounts</CardTitle>
              <CardDescription>Your active financial accounts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {accounts.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No accounts found</p>
              ) : (
                accounts.map((account, index) => (
                  <Link key={account.id} href={`/account/${account.id}`}>
                    <div className="flex items-center justify-between p-4 rounded-lg bg-black/20 border border-white/5 hover:border-primary/30 transition-colors cursor-pointer group">
                      <div className="flex items-center gap-4">
                        <div className={`h-10 w-10 rounded-full ${index === 0 ? 'bg-primary/10 group-hover:bg-primary/20' : 'bg-secondary/10 group-hover:bg-secondary/20'} flex items-center justify-center transition-colors`}>
                          <CreditCard className={`h-5 w-5 ${index === 0 ? 'text-primary' : 'text-secondary'}`} />
                        </div>
                        <div>
                          <p className="font-medium text-white capitalize">{account.accountType} Account</p>
                          <p className="text-sm text-muted-foreground">ID: {account.id}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold font-display text-white">${account.balance.toLocaleString()}</p>
                        <p className="text-xs text-green-400">Active</p>
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>
          
          <div className="space-y-4">
            <Card className="bg-card/30 border-white/10">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2">
                <Link href="/transfer">
                  <Button variant="outline" className="w-full justify-start border-white/10 hover:bg-white/5 hover:text-primary">
                    <ArrowUpRight className="mr-2 h-4 w-4" /> Transfer Funds
                  </Button>
                </Link>
                <Link href="/profile">
                   <Button variant="outline" className="w-full justify-start border-white/10 hover:bg-white/5 hover:text-secondary">
                    <User className="mr-2 h-4 w-4" /> Update Profile
                  </Button>
                </Link>
                <Link href="/preferences">
                   <Button variant="outline" className="w-full justify-start border-white/10 hover:bg-white/5 hover:text-accent">
                    <Activity className="mr-2 h-4 w-4" /> Preferences
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
