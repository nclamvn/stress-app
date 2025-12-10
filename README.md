# Stress.App – Ung dung Giam Cang Thang Ca Nhan Hoa, An Toan & Hien Dai

Stress.App la mot nen tang SaaS giup nguoi dung **giam cang thang, hieu ban than, va xay dung thoi quen cham soc tinh than** mot cach khoa hoc – nhe nhang – an toan.

Du an duoc trien khai theo kien truc chuan SaaS voi 7 buoc hoan chinh, bao gom danh gia trang thai, goi y nhiem vu chua lanh, chatbot AI an toan, ket noi chuyen gia va he thong gamification nang cao.

Trong tam cua san pham la **trai nghiem chua lanh**. Khong giang day, khong phan xet, khong chan doan. Ung dung dong vai tro **nguoi dong hanh ao**, giup nguoi dung di qua moi ngay voi tam the nhe nhang hon.

---

## Tinh nang noi bat

### 1. Danh gia muc cang thang khoa hoc (Assessment Center)

* Bo cau hoi Quick Stress Check 2 phut
* Tu dong phan loai 4 muc do: *low, moderate, high, crisis risk*
* Goi y nhiem vu phu hop ngay sau khi hoan thanh
* Lich su danh gia & bieu do stress trend

### 2. Nhiem vu chua lanh dang game (Gamified Missions)

* Hon 100 nhiem vu chia theo cap do: SOS, EASY, MEDIUM, HARD, COMMUNITY
* Moi nhiem vu co huong dan ro rang, thoi luong, canh bao an toan
* Mission Runner: giao dien lam nhiem vu truc quan, am ap
* Goi y nhiem vu bang **Mission Recommender Engine** dua tren stress, thoi diem va hanh vi nguoi dung

### 3. AI Therapist Chatbot – Am ap, khong phan xet, an toan

* Tro chuyen voi AI nhu mot nguoi ban dong hanh
* Luon tuan thu gioi han an toan (khong chan doan, khong ke don)
* Nhan dien khung hoang tinh than & hien thi hotline ho tro
* Goi y nhiem vu phu hop ngay trong khi chat

### 4. Ket noi chuyen gia (Expert Connect)

* Danh sach chuyen gia, hotline khan cap, to chuc ho tro
* Tim kiem theo thanh pho, chuyen mon, hinh thuc trao doi
* Gui yeu cau ho tro an danh
* Nhac kheo o cac truong hop stress cao

### 5. Dashboard ca nhan hoa

* Lich su stress theo thoi gian
* Streak – chuoi ngay duy tri cham soc ban than
* Tong phut thuc hanh chua lanh
* Phan tich hanh vi: thoi quen, dang nhiem vu phu hop, thoi diem de cang thang
* Badges & gamification giup dong luc on dinh

### 6. Trai nghiem nguoi dung dac biet em diu

* Giao dien Playful + Mint
* Hieu ung chuyen dong tinh te, khong gay phan tam
* Hinh minh hoa mem, cam giac nhe nhang
* Kha nang PWA: cai nhu ung dung dien thoai

---

## Kien truc tong the

```
app/
 ├─ missions/        # Mission Hub + Runner
 ├─ assessment/      # Stress Assessment Center
 ├─ chat/            # AI Therapist Chatbot
 ├─ experts/         # Expert Directory & Requests
 ├─ dashboard/       # Personal analytics & gamification
 ├─ api/             # Backend routes (Next.js Route Handlers)
lib/
 ├─ engine/          # Mission Recommender Engine
 ├─ assessment/      # Scoring logic
 ├─ chat/            # Safety filters + prompt builder
 ├─ experts/         # Data + business logic
 ├─ analytics/       # Streak, charts, aggregations
 ├─ gamification/    # Levels + badges system
 ├─ config/          # Design system (tokens, themes)
supabase/
 ├─ migrations/      # Database schema
 └─ seed/            # Missions, tags, badges sample data
```

---

## Cam ket an toan & dao duc

Stress.App duoc xay dung voi tu duy **safety-first**:

* Khong chan doan benh
* Khong thay the chuyen gia
* Nhan dien tu khoa nguy co tu lam hai ban than
* Hien thi hotline ho tro ngay lap tuc
* Khong luu tru du lieu nhay cam khong can thiet
* Cong khai minh bach cac gioi han cua AI

---

## Lo trinh phat trien (Roadmap)

### V1 – Hoan thien nen tang cot loi (da xong 90%)

* Assessment
* Mission Engine
* Chatbot AI
* Expert Connect
* Dashboard
* Gamification core

### V1.5 – Polish experience (dang tien hanh)

* Trang Homepage cap do Healing + Branding
* Mood Illustrations he thong
* Am thanh thu gian nhe
* Animation breathing tren hero
* Toi uu SEO + OpenGraph

### V2 – Mo rong tinh nang

#### 1. Mission Packs

* Bo nhiem vu theo chu de: "An than", "Mat ngu", "Cang thang cong viec", "Hoi phuc sau do vo"
* Dang audio + video nhe

#### 2. AI Mentor nang cao

* Nhan dien patterns dai han
* Goi y hanh trinh 7–14–30 ngay
* He thong "Personal Auras": mo hinh 4 kieu stress

#### 3. Gamification 2.0

* Seasonal challenges
* Level progression visual
* Unlockable themes (Mint, Dawn, Forest, Night Sky)

#### 4. Social Healing (v2.5)

* Khong phai mang xa hoi!
* Chi la "Healing Circles": nhom 4–8 nguoi lang nghe nhau
* Tich hop su kien online voi chuyen gia

### V3 – Danh cho doanh nghiep (B2B)

* Admin Dashboard
* Employee Stress Report (an danh)
* Nhiem vu chuyen biet cho van phong
* Onboarding nhan vien moi

---

## Tam nhin

Stress.App huong toi tro thanh **ung dung cham soc tinh than hang ngay** cho nguoi Viet:

* Khong len lop
* Khong khoa truong
* Khong ap luc
* Chi la mot noi *nguoi ta mo len moi khi muon tho mot hoi dai*.

Triet ly cua du an:
**"Healing is a lifestyle, not an emergency button."**
(Chua lanh la loi song, khong phai nut bam khi khung hoang.)

---

## Cong nghe su dung

* **Framework:** Next.js 14 (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **Database:** Supabase (PostgreSQL)
* **AI:** OpenAI GPT API
* **Icons:** Lucide React
* **Deployment:** Vercel

---

## Cai dat va chay

```bash
# Clone repository
git clone https://github.com/nclamvn/stress-app.git

# Di chuyen vao thu muc
cd stress-app

# Cai dat dependencies
npm install

# Chay development server
npm run dev

# Mo trinh duyet tai http://localhost:3000
```

---

## Nguoi thuc hien

Du an duoc phat trien voi khat vong tao ra mot san pham cong nghe mang tinh nhan van, an toan va dep.

---

## License

MIT License - Xem file [LICENSE](LICENSE) de biet them chi tiet.
