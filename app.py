import streamlit as st
import pandas as pd
import os
from datetime import datetime

# --- 1. 페이지 기본 설정 및 스타일 (다크 테마 & 초록색 그라데이션) ---
st.set_page_config(page_title="Dark War 252", page_icon="🎮", layout="centered")

# CSS를 활용한 UI 커스텀 (초록색 그라데이션 테두리 및 버튼 스타일링)
st.markdown("""
    <style>
    .main { background-color: #000000; color: #ffffff; }
    h1, h2, h3, p, label { color: #ffffff !important; }

    /* UID 입력창 초록색 그라데이션 테두리 */
    div[data-baseweb="input"] {
        border: 2px solid transparent !important;
        background-image: linear-gradient(#111, #111), linear-gradient(to right, #00ff66, #009944) !important;
        background-origin: border-box !important;
        background-clip: padding-box, border-box !important;
        border-radius: 6px !important;
    }

    /* 일반 버튼 스타일링 */
    div.stButton > button {
        background-color: #00ff66 !important;
        color: #000000 !important;
        font-weight: bold !important;
        width: 100%;
        border: none !important;
    }
    div.stButton > button:hover {
        background-color: #00cc55 !important;
    }
    </style>
""", unsafe_allow_html=True)

# --- 2. 데이터 저장용 CSV 파일 설정 ---
DB_FILE = "migration_list.csv"

def load_data():
    if os.path.exists(DB_FILE):
        return pd.read_csv(DB_FILE, dtype={'UID': str})
    return pd.DataFrame(columns=["UID", "닉네임", "현재 연맹", "국적", "성별", "등급", "타워 레벨", "전투력(M)", "희망 연맹", "신청 시간"])

def save_data(df):
    df.to_csv(DB_FILE, index=False, encoding='utf-8-sig')

# 세션 상태 초기화
if "step" not in st.session_state:
    st.session_state.step = "login"
if "uid" not in st.session_state:
    st.session_state.uid = ""

# --- 3. 다국어 번역 데이터 ---
languages = {
    "한국어": {
        "title": "Drak war : Survival 252서버", "login_btn": "접속하기", "form_title": "252서버 이민 희망 작성 양식",
        "form_desc": "252 서버에 오실 예정인 당신을 환영합니다. 이민자 목록을 위한 양식을 작성해주세요.",
        "lbl_nick": "1. 본인의 닉네임", "lbl_alli": "2. 현재 소속 연맹 이름", "lbl_nat": "3. 국적", "lbl_gen": "4. 성별",
        "lbl_grade": "5. 등급", "lbl_tower": "6. 본인의 타워레벨 (1~30, 산업 1~10)", "lbl_power": "7. 본인의 전투력 (단위: M)", "lbl_hope": "8. 희망 연맹",
        "save_btn": "저장하기", "msg_success": "신청서가 안전하게 저장되었습니다!"
    },
    "English": {
        "title": "Dark War: Survival Server 252", "login_btn": "Connect", "form_title": "Server 252 Migration Request Form",
        "form_desc": "Welcome to Server 252. Please fill out the form for the immigrant list.",
        "lbl_nick": "1. Your Nickname", "lbl_alli": "2. Current Alliance Name", "lbl_nat": "3. Nationality", "lbl_gen": "4. Gender",
        "lbl_grade": "5. Grade", "lbl_tower": "6. Your Tower Level (1~30, Industry 1~10)", "lbl_power": "7. Your Power (Unit: M)", "lbl_hope": "8. Desired Alliance",
        "save_btn": "Save", "msg_success": "Your application has been successfully saved!"
    },
    "日本語": {
        "title": "Dark War: Survival 252サーバー", "login_btn": "接続する", "form_title": "252サーバー移民希望申請書",
        "form_desc": "252サーバーへお越しになる皆様을 환영합니다. 移民者リストのためのフォームを記入してください。",
        "lbl_nick": "1. 自分のニックネーム", "lbl_alli": "2. 現在所属している連盟名", "lbl_nat": "3. 国籍", "lbl_gen": "4. 性別",
        "lbl_grade": "5. ランク", "lbl_tower": "6. 自分のタワーレベル (1~30, 産業 1~10)", "lbl_power": "7. 自分の戦闘力 (単位: M)", "lbl_hope": "8. 希望連盟",
        "save_btn": "保存する", "msg_success": "申請書が保存されました！"
    },
    "中文": {
        "title": "Dark War: Survival 252服", "login_btn": "登录", "form_title": "252服移民意向填写表单",
        "form_desc": "欢迎来到252服务器。请填写移民名单表单。",
        "lbl_nick": "1. 您的昵称", "lbl_alli": "2. 当前所属联盟名称", "lbl_nat": "3. 国籍", "lbl_gen": "4. 性别",
        "lbl_grade": "5. 等级", "lbl_tower": "6. 您的防御塔等级 (1~30, 工业 1~10)", "lbl_power": "7. 您的战斗力 (单位: M)", "lbl_hope": "8. 心仪联盟",
        "save_btn": "保存", "msg_success": "申请表已保存！"
    },
    "Tiếng Việt": {
        "title": "Dark War: Survival Máy chủ 252", "login_btn": "Kết nối", "form_title": "Mẫu Đăng Ký Di Cư Máy Chủ 252",
        "form_desc": "Chào mừng bạn đến với máy chủ 252. Vui lòng điền vào mẫu cho danh sách di cư.",
        "lbl_nick": "1. Biệt danh của bạn", "lbl_alli": "2. Tên liên minh hiện tại", "lbl_nat": "3. Quốc tịch", "lbl_gen": "4. Giới tính",
        "lbl_grade": "5. Cấp bậc", "lbl_tower": "6. Cấp độ tháp của bạn (1~30, Công nghiệp 1~10)", "lbl_power": "7. Lực chiến của bạn (Đơn vị: M)", "lbl_hope": "8. Liên minh mong muốn",
        "save_btn": "Lưu lại", "msg_success": "Đơn đăng ký của bạn đã được lưu!"
    }
}

# 우측 상단 언어 선택 (Streamlit 사이드바 활용)
lang_choice = st.sidebar.selectbox("Language / 언어 선택", list(languages.keys()))
lang = languages[lang_choice]


# --- 4. 화면 라우팅 시스템 ---

# [화면 1] 초기 UID 입력 화면
if st.session_state.step == "login":
    st.markdown(f"<h1 style='text-align: center;'>{lang['title']}</h1>", unsafe_allow_html=True)
    st.write("")

    uid_input = st.text_input("UID Input", placeholder="UID를 입력하세요 (Enter UID)", label_visibility="collapsed").strip()

    if st.button(lang['login_btn']):
        if uid_input:
            st.session_state.uid = uid_input
            if uid_input == "123456789252":
                st.session_state.step = "admin"
            else:
                st.session_state.step = "form"
            st.rerun()
        else:
            st.warning("UID를 입력해주세요.")

# [화면 2] 이민 신청 양식 작성 화면
elif st.session_state.step == "form":
    st.title(lang['form_title'])
    st.write(lang['form_desc'])
    st.markdown("---")

    # 기존 데이터가 있으면 불러와서 기본값으로 세팅
    df = load_data()
    existing_user = df[df["UID"] == st.session_state.uid]

    default_vals = {
        "nick": "", "alli": "", "nat": "", "gen": "남", "grade": "일반", "tower": "", "power": 0.0, "hope": ""
    }
    if not existing_user.empty:
        row = existing_user.iloc[0]
        default_vals = {
            "nick": row["닉네임"], "alli": row["현재 연맹"], "nat": row["국적"], "gen": row["성별"],
            "grade": row["등급"], "tower": row["타워 레벨"], "power": float(row["전투력(M)"]), "hope": row["희망 연맹"]
        }

    # 설문 항목들 (세로로 차례대로 배치)
    nick = st.text_input(lang['lbl_nick'], value=default_vals["nick"])
    alli = st.text_input(lang['lbl_alli'], value=default_vals["alli"])
    nat = st.text_input(lang['lbl_nat'], value=default_vals["nat"])

    gen_options = ["남", "여"] if lang_choice in ["한국어", "日本語", "中文"] else ["Male", "Female"] if lang_choice == "English" else ["Nam", "Nữ"]
    gen = st.radio(lang['lbl_gen'], gen_options, index=0 if default_vals["gen"] in ["남","Male","Nam"] else 1, horizontal=True)

    # 등급 선택 (도움말 텍스트로 보완)
    st.markdown(f"**{lang['lbl_grade']}** (일반:⚪ / 중급:🔵 / 고급:🟣 / 특급:🟠)")
    grade_map = {"일반": "일반 (회색)", "중급": "중급 (파란색)", "고급": "고급 (보라색)", "특급": "특급 (주황색)"}
    inv_grade_map = {v: k for k, v in grade_map.items()}
    selected_grade_label = st.radio("Grade Select", list(grade_map.values()), index=list(grade_map.keys()).index(default_vals["grade"]), label_visibility="collapsed")
    grade = inv_grade_map[selected_grade_label]

    tower = st.text_input(lang['lbl_tower'], value=default_vals["tower"], placeholder="예: 30 또는 산업 5")
    power = st.number_input(lang['lbl_power'], min_value=0.0, step=0.1, value=default_vals["power"])
    hope = st.text_input(lang['lbl_hope'], value=default_vals["hope"])

    st.write("")
    if st.button(lang['save_btn']):
        if nick and alli and nat and tower and hope:
            # 데이터 가공 및 저장
            new_row = {
                "UID": st.session_state.uid, "닉네임": nick, "현재 연맹": alli, "국적": nat,
                "성별": gen, "등급": grade, "타워 레벨": tower, "전투력(M)": power, "희망 연맹": hope,
                "신청 시간": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            }

            # 중복 UID 제거 후 삽입
            df = df[df["UID"] != st.session_state.uid]
            df = pd.concat([df, pd.DataFrame([new_row])], ignore_index=True)
            save_data(df)

            st.success(lang['msg_success'])

            # 로그아웃 및 초기화
            st.session_state.step = "login"
            st.session_state.uid = ""
            st.rerun()
        else:
            st.error("모든 칸을 입력해 주세요. (All fields are required.)")

# [화면 3] 관리자 대시보드 화면
elif st.session_state.step == "admin":
    st.title("🛡️ 252서버 이민 신청자 명단 (관리자)")

    df = load_data()

    col1, col2 = st.columns([4, 1])
    with col1:
        st.write(f"현재 총 **{len(df)}** 명의 이민 희망자가 등록되었습니다.")
    with col2:
        if st.button("로그아웃"):
            st.session_state.step = "login"
            st.session_state.uid = ""
            st.rerun()

    st.markdown("---")

    if not df.empty:
        # 웹 화면에 표출
        st.dataframe(df, use_container_width=True)

        # 엑셀 다운로드 버튼 제공
        csv_data = df.to_csv(index=False).encode('utf-8-sig')
        st.download_button(
            label="📊 Excel(CSV) 파일 다운로드",
            data=csv_data,
            file_name="DarkWar_252_Migration_List.csv",
            mime="text/csv"
        )
    else:
        st.info("아직 등록된 신청자가 없습니다.")