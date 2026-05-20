import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { useGetApplication, useSubmitApplication } from "@workspace/api-client-react";
import { LanguageSelector } from "@/components/LanguageSelector";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function Form() {
  const [, setLocation] = useLocation();
  const { t } = useLanguage();
  const { toast } = useToast();
  
  const uid = sessionStorage.getItem("dw252_uid");
  
  useEffect(() => {
    if (!uid) {
      setLocation("/");
    }
  }, [uid, setLocation]);

  const { data: existingApp, isLoading: isFetching } = useGetApplication(uid || "", {
    query: { enabled: !!uid }
  });

  const submitApp = useSubmitApplication();

  const [formData, setFormData] = useState({
    nickname: "",
    currentAlliance: "",
    nationality: "",
    gender: "Male",
    grade: "normal",
    towerLevel: "",
    power: "",
    desiredAlliance: ""
  });

  useEffect(() => {
    if (existingApp) {
      setFormData({
        nickname: existingApp.nickname,
        currentAlliance: existingApp.currentAlliance,
        nationality: existingApp.nationality,
        gender: existingApp.gender,
        grade: existingApp.grade,
        towerLevel: existingApp.towerLevel,
        power: existingApp.power.toString(),
        desiredAlliance: existingApp.desiredAlliance
      });
    }
  }, [existingApp]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid) return;

    submitApp.mutate({
      data: {
        uid,
        nickname: formData.nickname,
        currentAlliance: formData.currentAlliance,
        nationality: formData.nationality,
        gender: formData.gender,
        grade: formData.grade,
        towerLevel: formData.towerLevel,
        power: Number(formData.power) || 0,
        desiredAlliance: formData.desiredAlliance
      }
    }, {
      onSuccess: () => {
        toast({
          title: t.success,
          className: "bg-primary text-primary-foreground border-none"
        });
        setLocation("/");
      }
    });
  };

  if (!uid) return null;

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col p-4 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={() => setLocation("/")} className="border-border">
            ←
          </Button>
          <div className="text-xs font-mono text-muted-foreground">UID: <span className="text-primary">{uid}</span></div>
        </div>
        <LanguageSelector />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl mx-auto flex-1"
      >
        <div className="mb-8 border-l-4 border-primary pl-4">
          <h1 className="text-2xl font-bold tracking-tight uppercase">{t.formTitle}</h1>
          <p className="text-muted-foreground mt-2 text-sm">{t.formDesc}</p>
        </div>

        {isFetching ? (
          <div className="animate-pulse space-y-4">
            <div className="h-12 bg-muted rounded"></div>
            <div className="h-12 bg-muted rounded"></div>
            <div className="h-12 bg-muted rounded"></div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 pb-20">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>{t.nick}</Label>
                <div className="gradient-border-wrap">
                  <Input name="nickname" value={formData.nickname} onChange={handleChange} required className="bg-background border-none" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>{t.alli}</Label>
                <div className="gradient-border-wrap">
                  <Input name="currentAlliance" value={formData.currentAlliance} onChange={handleChange} required className="bg-background border-none" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>{t.nat}</Label>
                <div className="gradient-border-wrap">
                  <Input name="nationality" value={formData.nationality} onChange={handleChange} required className="bg-background border-none" />
                </div>
              </div>

              <div className="space-y-2 bg-card p-4 rounded-md border border-border">
                <Label className="mb-3 block">{t.gen}</Label>
                <RadioGroup value={formData.gender} onValueChange={(v) => handleSelectChange('gender', v)} className="flex gap-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Male" id="r1" />
                    <Label htmlFor="r1">{t.male}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Female" id="r2" />
                    <Label htmlFor="r2">{t.female}</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2 bg-card p-4 rounded-md border border-border">
                <Label className="mb-3 block">{t.grade}</Label>
                <RadioGroup value={formData.grade} onValueChange={(v) => handleSelectChange('grade', v)} className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="normal" id="g1" />
                    <Label htmlFor="g1" className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-gray-500" />
                      Normal
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="intermediate" id="g2" />
                    <Label htmlFor="g2" className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-blue-500" />
                      Intermediate
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="advanced" id="g3" />
                    <Label htmlFor="g3" className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-purple-500" />
                      Advanced
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="elite" id="g4" />
                    <Label htmlFor="g4" className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-orange-500" />
                      Elite
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label>{t.tower}</Label>
                <div className="gradient-border-wrap">
                  <Input name="towerLevel" value={formData.towerLevel} onChange={handleChange} required className="bg-background border-none" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>{t.power}</Label>
                <div className="gradient-border-wrap">
                  <Input name="power" type="number" step="any" value={formData.power} onChange={handleChange} required className="bg-background border-none font-mono" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>{t.hope}</Label>
                <div className="gradient-border-wrap">
                  <Input name="desiredAlliance" value={formData.desiredAlliance} onChange={handleChange} required className="bg-background border-none" />
                </div>
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={submitApp.isPending}
              className="w-full h-14 text-lg font-bold uppercase bg-primary text-primary-foreground hover:bg-primary/90 mt-8"
            >
              {submitApp.isPending ? "..." : t.save}
            </Button>
          </form>
        )}
      </motion.div>
    </div>
  );
}