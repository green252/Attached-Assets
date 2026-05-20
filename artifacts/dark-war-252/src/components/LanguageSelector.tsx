import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage, Language } from "@/lib/i18n";

export function LanguageSelector() {
  const { lang, setLang } = useLanguage();

  return (
    <Select value={lang} onValueChange={(val) => setLang(val as Language)}>
      <SelectTrigger className="w-[140px] bg-background/50 border-border backdrop-blur-sm">
        <SelectValue placeholder="Language" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="한국어">한국어</SelectItem>
        <SelectItem value="English">English</SelectItem>
        <SelectItem value="日本語">日本語</SelectItem>
        <SelectItem value="中文">中文</SelectItem>
        <SelectItem value="Tiếng Việt">Tiếng Việt</SelectItem>
      </SelectContent>
    </Select>
  );
}