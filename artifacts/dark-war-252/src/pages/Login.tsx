import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import { LanguageSelector } from "@/components/LanguageSelector";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Login() {
  const [uid, setUid] = useState("");
  const [, setLocation] = useLocation();
  const { t } = useLanguage();

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid.trim()) return;
    
    sessionStorage.setItem("dw252_uid", uid);
    if (uid === "123456789252") {
      setLocation("/admin");
    } else {
      setLocation("/form");
    }
  };

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col items-center justify-center relative p-4 overflow-hidden">
      <div className="absolute top-4 right-4 z-50">
        <LanguageSelector />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-primary uppercase glow-text">
            {t.title}
          </h1>
          <div className="h-1 w-24 bg-primary mx-auto mt-4" />
        </div>

        <form onSubmit={handleConnect} className="space-y-6">
          <div className="space-y-2">
            <div className="gradient-border-wrap">
              <Input
                value={uid}
                onChange={(e) => setUid(e.target.value)}
                placeholder="Enter UID"
                className="w-full bg-background border-none text-xl py-6 text-center font-mono tracking-widest placeholder:text-muted-foreground/50 focus-visible:ring-0 rounded-[calc(var(--radius)-1px)]"
                data-testid="input-uid"
              />
            </div>
          </div>
          
          <Button 
            type="submit" 
            className="w-full h-14 text-lg font-bold tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90 transition-all rounded-sm shadow-[0_0_20px_rgba(0,255,102,0.3)] hover:shadow-[0_0_30px_rgba(0,255,102,0.5)]"
            data-testid="button-connect"
          >
            {t.loginBtn}
          </Button>
        </form>
      </motion.div>
      
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20" style={{
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(0, 255, 102, 0.1) 0%, transparent 50%), 
          linear-gradient(rgba(0, 255, 102, 0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 255, 102, 0.05) 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 40px 40px, 40px 40px',
        backgroundPosition: '0 0, 0 0, 0 0'
      }} />
    </div>
  );
}