import { useEffect } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { useListApplications, useGetApplicationStats } from "@workspace/api-client-react";
import { LanguageSelector } from "@/components/LanguageSelector";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function Admin() {
  const [, setLocation] = useLocation();
  const { t } = useLanguage();
  const uid = sessionStorage.getItem("dw252_uid");

  useEffect(() => {
    if (uid !== "123456789252") {
      setLocation("/");
    }
  }, [uid, setLocation]);

  const { data: apps, isLoading: isAppsLoading } = useListApplications({ query: { enabled: uid === "123456789252" } });
  const { data: stats, isLoading: isStatsLoading } = useGetApplicationStats({ query: { enabled: uid === "123456789252" } });

  const handleLogout = () => {
    sessionStorage.removeItem("dw252_uid");
    setLocation("/");
  };

  const handleDownloadCSV = () => {
    if (!apps || apps.length === 0) return;
    
    const headers = ["UID", "Nickname", "Current Alliance", "Nationality", "Gender", "Grade", "Tower Level", "Power (M)", "Desired Alliance", "Applied At"];
    const csvRows = apps.map(app => [
      app.uid,
      app.nickname,
      app.currentAlliance,
      app.nationality,
      app.gender,
      app.grade,
      app.towerLevel,
      app.power.toString(),
      app.desiredAlliance,
      new Date(app.appliedAt).toLocaleString()
    ]);
    
    const csvContent = [
      headers.join(","),
      ...csvRows.map(row => row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(","))
    ].join("\n");
    
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `dark-war-252-applications-${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "normal": return "bg-gray-500 text-white";
      case "intermediate": return "bg-blue-500 text-white";
      case "advanced": return "bg-purple-500 text-white";
      case "elite": return "bg-orange-500 text-white";
      default: return "bg-gray-500 text-white";
    }
  };

  if (uid !== "123456789252") return null;

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col p-4 md:p-8">
      <div className="flex justify-between items-center mb-8 border-b border-border pb-4">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold uppercase tracking-widest text-primary">COMMAND CENTER <span className="text-muted-foreground text-sm font-mono">[SERVER 252]</span></h1>
        </div>
        <div className="flex items-center gap-4">
          <LanguageSelector />
          <Button variant="outline" onClick={handleLogout} className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground">
            {t.logout}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-card border border-border p-6 rounded-lg shadow-sm">
          <div className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Total Operatives</div>
          <div className="text-4xl font-black font-mono text-primary">{isStatsLoading ? "-" : stats?.total}</div>
        </div>
        <div className="bg-card border border-border p-6 rounded-lg shadow-sm">
          <div className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Recent (24h)</div>
          <div className="text-4xl font-black font-mono text-primary">{isStatsLoading ? "-" : stats?.recentCount}</div>
        </div>
        <div className="bg-card border border-border p-6 rounded-lg shadow-sm col-span-1 md:col-span-2 flex flex-col justify-center">
          <div className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Forces Distribution</div>
          <div className="flex gap-4">
            {isStatsLoading ? "-" : stats?.byGrade.map(g => (
              <div key={g.grade} className="flex flex-col items-center">
                <Badge variant="outline" className={`${getGradeColor(g.grade)} border-none uppercase text-xs mb-1`}>{g.grade}</Badge>
                <span className="font-mono text-lg">{g.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold uppercase">Operative Roster</h2>
        <Button onClick={handleDownloadCSV} disabled={!apps || apps.length === 0} className="bg-secondary text-secondary-foreground hover:bg-secondary/80 font-mono text-xs">
          [ {t.download} ]
        </Button>
      </div>

      <div className="border border-border rounded-lg overflow-hidden bg-card/50 backdrop-blur">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="font-mono uppercase text-xs">UID</TableHead>
              <TableHead className="font-mono uppercase text-xs">{t.nick}</TableHead>
              <TableHead className="font-mono uppercase text-xs">{t.alli}</TableHead>
              <TableHead className="font-mono uppercase text-xs">{t.nat}</TableHead>
              <TableHead className="font-mono uppercase text-xs">{t.gen}</TableHead>
              <TableHead className="font-mono uppercase text-xs">{t.grade}</TableHead>
              <TableHead className="font-mono uppercase text-xs">Tower</TableHead>
              <TableHead className="font-mono uppercase text-xs text-right">Power(M)</TableHead>
              <TableHead className="font-mono uppercase text-xs">{t.hope}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isAppsLoading ? (
              <TableRow><TableCell colSpan={9} className="text-center py-8 text-muted-foreground">Loading roster...</TableCell></TableRow>
            ) : apps?.length === 0 ? (
              <TableRow><TableCell colSpan={9} className="text-center py-8 text-muted-foreground">No operatives registered.</TableCell></TableRow>
            ) : (
              apps?.map((app, i) => (
                <TableRow key={app.uid} className="group hover:bg-muted/30 transition-colors">
                  <TableCell className="font-mono text-xs text-muted-foreground group-hover:text-foreground">{app.uid}</TableCell>
                  <TableCell className="font-bold">{app.nickname}</TableCell>
                  <TableCell>{app.currentAlliance}</TableCell>
                  <TableCell>{app.nationality}</TableCell>
                  <TableCell className="text-muted-foreground">{app.gender === "Male" ? t.male : t.female}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`${getGradeColor(app.grade)} border-none text-[10px] uppercase`}>{app.grade}</Badge>
                  </TableCell>
                  <TableCell className="font-mono">{app.towerLevel}</TableCell>
                  <TableCell className="text-right font-mono text-primary">{app.power}</TableCell>
                  <TableCell className="text-muted-foreground">{app.desiredAlliance}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}