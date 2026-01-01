import { useState } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { api } from "@/lib/api";
import { Settings, Save, AlertTriangle, Flag } from "lucide-react";

export default function Preferences() {
  const [preferences, setPreferences] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [flag, setFlag] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResponse(null);
    setFlag(null);

    try {
      const result = await api.savePreferences(preferences);
      setResponse(result.message);
      if (result.flag) {
        setFlag(result.flag);
      }
    } catch (error) {
      setResponse(error instanceof Error ? error.message : "Failed to save preferences");
    } finally {
      setLoading(false);
    }
  };

  const rceExamplePayload = `{
  "theme": "dark",
  "constructor": {
    "constructor": "global.unlocked = true; return {}"
  }
}`.trim();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <h1 className="text-3xl font-display font-bold mb-8">User Preferences</h1>

        {flag && (
          <Alert className="mb-6 bg-accent/10 border-accent/50 text-accent">
            <Flag className="h-4 w-4" />
            <AlertDescription className="font-mono">
              <p className="font-bold">PREFERENCES UPDATED SUCCESSFULLY!</p>
              <p className="mt-2">Flag: {flag}</p>
              <p className="text-xs mt-2">
                Special configuration detected
              </p>
            </AlertDescription>
          </Alert>
        )}

        <Card className="bg-card/50 backdrop-blur border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-accent" />
              Configuration Editor
            </CardTitle>
            <CardDescription>
              Modify your user settings via JSON object
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {response && !flag && (
                <Alert className={response.includes("success") ? "bg-green-500/10 border-green-500/50" : "bg-destructive/10 border-destructive/50"}>
                  <AlertDescription>{response}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="prefs">Settings JSON</Label>
                <Textarea
                  id="prefs"
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                  className="min-h-[250px] bg-black/30 border-white/10 focus:border-accent/50 font-mono text-xs text-accent"
                  placeholder={rceExamplePayload}
                />
                <p className="text-xs text-muted-foreground">
                  Configure your user preferences using JSON format
                </p>
              </div>

              <Button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-white font-bold"
                disabled={loading}
              >
                <Save className="mr-2 h-4 w-4" /> {loading ? "Saving..." : "Save Preferences"}
              </Button>
            </form>
          </CardContent>
        </Card>

      </div>
    </Layout>
  );
}
