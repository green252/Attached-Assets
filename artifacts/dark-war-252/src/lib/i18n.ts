import { useState, useEffect, useCallback } from "react";

export type Language = "한국어" | "English" | "日本語" | "中文" | "Tiếng Việt";

export const translations = {
  "한국어": {
    title: "Dark war : Survival 252서버",
    loginBtn: "접속하기",
    formTitle: "252서버 이민 희망 작성 양식",
    formDesc: "252 서버에 오실 예정인 당신을 환영합니다. 이민자 목록을 위한 양식을 작성해주세요.",
    nick: "닉네임",
    alli: "현재 소속 연맹 이름",
    nat: "국적",
    gen: "성별",
    grade: "등급",
    tower: "타워레벨 (1~30, 산업 1~10)",
    power: "전투력 (단위: M)",
    hope: "희망 연맹",
    save: "저장하기",
    success: "신청서가 안전하게 저장되었습니다!",
    male: "남",
    female: "여",
    logout: "로그아웃",
    download: "Excel(CSV) 파일 다운로드"
  },
  "English": {
    title: "Dark War: Survival Server 252",
    loginBtn: "Connect",
    formTitle: "Server 252 Migration Request Form",
    formDesc: "Welcome to Server 252. Please fill out the form for the immigrant list.",
    nick: "Nickname",
    alli: "Current Alliance Name",
    nat: "Nationality",
    gen: "Gender",
    grade: "Grade",
    tower: "Tower Level (1~30, Industry 1~10)",
    power: "Power (Unit: M)",
    hope: "Desired Alliance",
    save: "Save",
    success: "Your application has been successfully saved!",
    male: "Male",
    female: "Female",
    logout: "Logout",
    download: "Download Excel (CSV)"
  },
  "日本語": {
    title: "Dark War: Survival 252サーバー",
    loginBtn: "接続する",
    formTitle: "252サーバー移民希望申請書",
    formDesc: "252サーバーへお越しになる皆様を歓迎します。移民者リストのためのフォームを記入してください。",
    nick: "ニックネーム",
    alli: "現在所属連盟名",
    nat: "国籍",
    gen: "性別",
    grade: "ランク",
    tower: "タワーレベル (1~30, 産業 1~10)",
    power: "戦闘力 (単位: M)",
    hope: "希望連盟",
    save: "保存する",
    success: "申請書が保存されました！",
    male: "男",
    female: "女",
    logout: "ログアウト",
    download: "Excel(CSV)ファイルダウンロード"
  },
  "中文": {
    title: "Dark War: Survival 252服",
    loginBtn: "登录",
    formTitle: "252服移民意向填写表单",
    formDesc: "欢迎来到252服务器。请填写移民名单表单。",
    nick: "昵称",
    alli: "当前所属联盟名称",
    nat: "国籍",
    gen: "性别",
    grade: "等级",
    tower: "防御塔等级 (1~30, 工业 1~10)",
    power: "战斗力 (单位: M)",
    hope: "心仪联盟",
    save: "保存",
    success: "申请表已保存！",
    male: "男",
    female: "女",
    logout: "退出",
    download: "下载Excel(CSV)文件"
  },
  "Tiếng Việt": {
    title: "Dark War: Survival Máy chủ 252",
    loginBtn: "Kết nối",
    formTitle: "Mẫu Đăng Ký Di Cư Máy Chủ 252",
    formDesc: "Chào mừng bạn đến với máy chủ 252. Vui lòng điền vào mẫu cho danh sách di cư.",
    nick: "Biệt danh",
    alli: "Tên liên minh hiện tại",
    nat: "Quốc tịch",
    gen: "Giới tính",
    grade: "Cấp bậc",
    tower: "Cấp độ tháp (1~30, Công nghiệp 1~10)",
    power: "Lực chiến (Đơn vị: M)",
    hope: "Liên minh mong muốn",
    save: "Lưu lại",
    success: "Đơn đăng ký của bạn đã được lưu!",
    male: "Nam",
    female: "Nữ",
    logout: "Đăng xuất",
    download: "Tải xuống Excel (CSV)"
  }
} as const;

export function useLanguage() {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem("dw252_lang");
    if (saved && saved in translations) {
      return saved as Language;
    }
    return "한국어";
  });

  const setLang = useCallback((newLang: Language) => {
    localStorage.setItem("dw252_lang", newLang);
    setLangState(newLang);
    // Dispatch event so other components can listen
    window.dispatchEvent(new Event("languagechange"));
  }, []);

  useEffect(() => {
    const listener = () => {
      const saved = localStorage.getItem("dw252_lang");
      if (saved && saved in translations && saved !== lang) {
        setLangState(saved as Language);
      }
    };
    window.addEventListener("languagechange", listener);
    return () => window.removeEventListener("languagechange", listener);
  }, [lang]);

  return { lang, setLang, t: translations[lang] };
}