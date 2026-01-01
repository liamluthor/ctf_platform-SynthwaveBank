import { useState, useEffect } from "react";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { api } from "@/lib/api";
import { ShieldAlert, Server, Users, Database, Flag, AlertCircle } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

export default function Admin() {
  const [adminData, setAdminData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const data = await api.getAdminPanel();
        setAdminData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load admin panel");
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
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

  if (error) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8 max-w-3xl">
          <Alert variant="destructive" className="bg-destructive/10 border-destructive/50">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <ShieldAlert className="h-8 w-8 text-destructive" />
          <h1 className="text-3xl font-display font-bold text-destructive">Admin Control Panel</h1>
        </div>

        {adminData?.flag && (
          <Alert className="mb-6 bg-destructive/10 border-destructive/50 text-destructive">
            <Flag className="h-4 w-4" />
            <AlertDescription className="font-mono">
              <p className="font-bold">ACCESS GRANTED!</p>
              <p className="mt-2">Flag: {adminData.flag}</p>
              <p className="text-xs mt-2">
                Administrative privileges detected
              </p>
            </AlertDescription>
          </Alert>
        )}

        {!adminData?.isRealAdmin && !adminData?.flag && (
          <Alert className="mb-6 bg-yellow-500/10 border-yellow-500/50 text-yellow-500">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Access level verification in progress.
            </AlertDescription>
          </Alert>
        )}
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-destructive/10 border-destructive/30">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-destructive">System Load</CardTitle>
              <Server className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono text-white">42%</div>
              <p className="text-xs text-destructive/70">Stable</p>
            </CardContent>
          </Card>
          
          <Card className="bg-destructive/10 border-destructive/30">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-destructive">Active Sessions</CardTitle>
              <Users className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono text-white">1,337</div>
              <p className="text-xs text-destructive/70">Monitoring active</p>
            </CardContent>
          </Card>
          
          <Card className="bg-destructive/10 border-destructive/30">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-destructive">Database</CardTitle>
              <Database className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono text-white">CONNECTED</div>
              <p className="text-xs text-destructive/70">Latency: 12ms</p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-black/40 border-destructive/20">
          <CardHeader>
            <CardTitle className="text-destructive">System Users</CardTitle>
            <CardDescription>All registered users</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="font-mono text-sm space-y-2">
              {adminData?.users && adminData.users.length > 0 ? (
                adminData.users.map((user: any) => (
                  <div key={user.id} className="flex gap-4 p-2 border-b border-white/5">
                    <span className="w-12 text-muted-foreground">#{user.id}</span>
                    <span className="flex-1 text-white">{user.username}</span>
                    <span className={`w-20 ${user.role === 'admin' ? 'text-destructive' : 'text-secondary'}`}>
                      {user.role}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground">No users found</p>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 text-sm text-muted-foreground">
          <p className="font-mono">
            Debug Info: Real Admin Status = {adminData?.isRealAdmin ? "TRUE" : "FALSE"}
          </p>
        </div>
      </div>
    </Layout>
  );
}
