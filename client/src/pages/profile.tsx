import { useState, useEffect } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuth } from "@/lib/auth";
import { api } from "@/lib/api";
import { User, Save, AlertCircle, Shield } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

export default function Profile() {
  const { user } = useAuth();
  const [bio, setBio] = useState("");
  const [currentBio, setCurrentBio] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profile = await api.getProfile();
        setBio(profile.bio || "");
        setCurrentBio(profile.bio || "");
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      await api.updateProfile(bio);
      setCurrentBio(bio);
      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <Spinner className="h-8 w-8 text-primary" />
        </div>
      </Layout>
    );
  }

  const initials = user?.username.substring(0, 2).toUpperCase() || "U";

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <h1 className="text-3xl font-display font-bold mb-8">User Profile</h1>

        <Card className="bg-card/50 backdrop-blur border-white/10">
          <CardHeader>
            <div className="flex items-center gap-4 mb-2">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold">
                {initials}
              </div>
              <div>
                <CardTitle>{user?.username}</CardTitle>
                <CardDescription>Role: {user?.role}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {message && (
                <Alert className={message.includes("success") ? "bg-green-500/10 border-green-500/50" : "bg-destructive/10 border-destructive/50"}>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{message}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="bio">About Me (Bio)</Label>
                <Textarea
                  id="bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us about yourself..."
                  className="min-h-[150px] bg-black/20 border-white/10 focus:border-primary/50 font-mono text-sm"
                />
                <p className="text-xs text-muted-foreground">
                  This bio will be displayed on your profile. HTML is allowed for styling.
                </p>
              </div>

              <div className="pt-4 border-t border-white/5">
                <Button
                  type="submit"
                  className="bg-secondary hover:bg-secondary/90 text-black font-semibold"
                  disabled={saving}
                >
                  <Save className="mr-2 h-4 w-4" /> {saving ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="mt-8 p-4 border border-dashed border-white/20 rounded-lg bg-black/20">
          <h3 className="text-sm font-mono text-muted-foreground mb-2">PREVIEW (Current Bio):</h3>
          <div className="p-4 bg-card/50 rounded text-foreground">
            {currentBio ? (
              <div dangerouslySetInnerHTML={{ __html: currentBio }} />
            ) : (
              <p className="text-muted-foreground italic">No bio set</p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
