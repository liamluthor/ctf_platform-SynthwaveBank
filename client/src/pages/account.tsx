import { useState, useEffect } from "react";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useParams } from "wouter";
import { CreditCard, DollarSign, Calendar, AlertCircle, Flag } from "lucide-react";
import { api, type Account } from "@/lib/api";
import { Spinner } from "@/components/ui/spinner";

export default function AccountPage() {
  const { id } = useParams();
  const [account, setAccount] = useState<Account | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAccount = async () => {
      if (!id) return;

      try {
        const accountData = await api.getAccount(parseInt(id));
        setAccount(accountData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load account");
      } finally {
        setLoading(false);
      }
    };

    fetchAccount();
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <Spinner className="h-8 w-8 text-primary" />
        </div>
      </Layout>
    );
  }

  if (error || !account) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8 max-w-3xl">
          <Alert variant="destructive" className="bg-destructive/10 border-destructive/50">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error || "Account not found"}</AlertDescription>
          </Alert>
        </div>
      </Layout>
    );
  }

  // Detect if account number looks like a flag (for UI indication)
  const isFlag = account.accountNumber.includes("Raptor{");

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <h1 className="text-3xl font-display font-bold mb-8">Account Details</h1>

        {isFlag && (
          <Alert className="mb-4 bg-secondary/10 border-secondary/50 text-secondary">
            <Flag className="h-4 w-4" />
            <AlertDescription className="font-mono text-sm">
              Special account detected: #{account.id}
            </AlertDescription>
          </Alert>
        )}

        <Card className="bg-card/50 backdrop-blur border-white/10 mb-8">
          <CardHeader className="border-b border-white/5 pb-6">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl capitalize">{account.accountType} Account</CardTitle>
                <CardDescription className="font-mono mt-1">ID: #{account.id}</CardDescription>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                <CreditCard className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <DollarSign className="h-3 w-3" /> Current Balance
                </span>
                <p className="text-2xl font-bold font-display text-white">${account.balance.toLocaleString()}</p>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground">Status</span>
                <p className="text-lg font-medium text-green-400">Active</p>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground">User ID</span>
                <p className="text-lg font-medium text-white">#{account.userId}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5">
              <span className="text-sm text-muted-foreground">Account Number</span>
              <p className={`text-lg font-mono mt-1 ${isFlag ? 'text-secondary font-bold' : 'text-white'}`}>
                {account.accountNumber}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
