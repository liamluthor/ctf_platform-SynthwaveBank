import { useState } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { api } from "@/lib/api";
import { ArrowRightLeft, AlertTriangle, Upload, Send } from "lucide-react";

export default function Transfer() {
  const [toUsername, setToUsername] = useState("");
  const [amount, setAmount] = useState("");
  const [transferMessage, setTransferMessage] = useState("");
  const [transferLoading, setTransferLoading] = useState(false);

  const [xmlInput, setXmlInput] = useState("");
  const [xmlResponse, setXmlResponse] = useState<string | null>(null);
  const [xmlLoading, setXmlLoading] = useState(false);

  const handleStandardTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    setTransferLoading(true);
    setTransferMessage("");

    try {
      await api.transfer(toUsername, parseInt(amount));
      setTransferMessage(`Successfully transferred $${amount} to ${toUsername}`);
      setToUsername("");
      setAmount("");
    } catch (error) {
      setTransferMessage(error instanceof Error ? error.message : "Transfer failed");
    } finally {
      setTransferLoading(false);
    }
  };

  const handleXmlTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    setXmlLoading(true);
    setXmlResponse(null);

    try {
      const result = await api.transferXml(xmlInput);
      setXmlResponse(JSON.stringify(result, null, 2));
    } catch (error) {
      setXmlResponse(error instanceof Error ? error.message : "XML transfer failed");
    } finally {
      setXmlLoading(false);
    }
  };

  const xxeExampleXml = `<?xml version="1.0"?>
<!DOCTYPE transfer [
  <!ENTITY xxe SYSTEM "file:///app/flag.txt">
]>
<transfer>
  <to>admin</to>
  <amount>&xxe;</amount>
</transfer>`.trim();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <h1 className="text-3xl font-display font-bold mb-8">Fund Transfer</h1>

        <Tabs defaultValue="standard" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-card/30">
            <TabsTrigger value="standard">Standard Transfer</TabsTrigger>
            <TabsTrigger value="xml">XML Transfer</TabsTrigger>
          </TabsList>

          <TabsContent value="standard">
            <Card className="bg-card/50 backdrop-blur border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="h-5 w-5 text-primary" />
                  Standard Transfer
                </CardTitle>
                <CardDescription>
                  Transfer funds to another user
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleStandardTransfer} className="space-y-6">
                  {transferMessage && (
                    <Alert className={transferMessage.includes("Success") ? "bg-green-500/10 border-green-500/50" : "bg-destructive/10 border-destructive/50"}>
                      <AlertDescription>{transferMessage}</AlertDescription>
                    </Alert>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="toUsername">Recipient Username</Label>
                    <Input
                      id="toUsername"
                      value={toUsername}
                      onChange={(e) => setToUsername(e.target.value)}
                      placeholder="Enter recipient username"
                      className="bg-black/20 border-white/10 focus:border-primary"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount</Label>
                    <Input
                      id="amount"
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="bg-black/20 border-white/10 focus:border-primary"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-white"
                    disabled={transferLoading}
                  >
                    {transferLoading ? "Processing..." : "Send Transfer"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="xml">
            <Card className="bg-card/50 backdrop-blur border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-secondary" />
                  XML Transaction Interface
                </CardTitle>
                <CardDescription>
                  Submit a raw XML transfer request (LEGACY)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleXmlTransfer} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="xmlInput">XML Payload</Label>
                    <Textarea
                      id="xmlInput"
                      value={xmlInput}
                      onChange={(e) => setXmlInput(e.target.value)}
                      className="min-h-[250px] bg-black/30 border-white/10 focus:border-secondary/50 font-mono text-xs text-green-400"
                      placeholder={xxeExampleXml}
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-secondary hover:bg-secondary/90 text-black font-bold"
                    disabled={xmlLoading}
                  >
                    {xmlLoading ? "Processing..." : "Execute XML Transfer"}
                  </Button>
                </form>

                {xmlResponse && (
                  <div className="mt-6 p-4 bg-black/40 border border-secondary/20 rounded">
                    <p className="text-xs text-muted-foreground mb-2">Response:</p>
                    <pre className="text-sm font-mono text-secondary overflow-x-auto">
                      {xmlResponse}
                    </pre>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
