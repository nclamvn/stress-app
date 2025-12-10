# Stress Relief Gamified SaaS — Blueprint

> **Version:** 1.0.0
> **Last Updated:** 2024-12-09
> **Status:** Active Development

## 1. Overview

Ứng dụng SaaS giúp người dùng giảm căng thẳng và lo âu thông qua:

- **Assessment Center** — Khảo sát mức độ stress, lo âu, giấc ngủ, nhân cách
- **Gamified Mission Engine** — Bộ nhiệm vụ dạng game từ dễ đến khó
- **AI Therapist Chatbot** — Người đồng hành lắng nghe và gợi ý nhiệm vụ phù hợp
- **Expert Connect API** — Kết nối chuyên gia tâm lý thật khi cần

### 1.1. Vision

Tạo ra một không gian an toàn, thân thiện nơi mọi người có thể:
- Hiểu rõ hơn về trạng thái tinh thần của mình
- Xây dựng thói quen chăm sóc bản thân bền vững
- Nhận được hỗ trợ kịp thời khi cần

### 1.2. Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Daily Active Users | 1000+ | Analytics |
| Mission Completion Rate | >60% | App tracking |
| User Retention (7-day) | >40% | Cohort analysis |
| Stress Reduction | 20%+ improvement | Pre/post assessment |
| Crisis Escalation Response | <2 min | System monitoring |

## 2. Modules

### 2.1. Assessment Center

**Purpose:** Đánh giá và theo dõi trạng thái tinh thần người dùng

**Features:**
- Các bài test chuẩn hóa: GAD-7, PHQ-9, DASS-21, PSQI
- Tạo Stress Profile cá nhân (nhẹ / vừa / nặng)
- Phát hiện patterns: mất ngủ, overthinking, kiệt sức
- Theo dõi tiến trình theo thời gian

**Data Flow:**
```
User → Assessment → Scoring Engine → Stress Profile → Mission Recommender
```

### 2.2. Gamified Mission Engine

**Purpose:** Cung cấp các hoạt động giảm stress có cấu trúc và động lực

**Mission Levels:**

| Level | Mục đích | Thời lượng | Khi nào dùng |
|-------|----------|------------|--------------|
| SOS | Giảm căng thẳng ngay | 2-10 phút | Panic, khủng hoảng |
| EASY | Thói quen nhỏ | 3-15 phút | Hàng ngày |
| MEDIUM | Đào sâu | 10-30 phút | Sẵn sàng explore |
| HARD | Phát triển nội lực | 20-60 phút | Cam kết thay đổi |
| COMMUNITY | Kết nối & cho đi | 30-180 phút | Tinh thần ổn định |

**Gamification Elements:**
- Progress tracking với visual feedback
- Badge system (9 badges, 3 levels)
- Streak counting
- Personal mission recommendations

### 2.3. AI Therapist Chatbot

**Purpose:** Đồng hành, lắng nghe, hướng dẫn người dùng

**Core Capabilities:**
- Conversational support với tone đồng cảm
- Emotion recognition và reflection
- Mission recommendation dựa trên context
- Safety guard cho crisis detection

**Safety Features:**
- Keyword detection cho self-harm indicators
- Automatic escalation flow
- Expert connect integration
- Resource provision (hotlines, articles)

### 2.4. Expert Connect API

**Purpose:** Cầu nối tới chuyên gia tâm lý thực

**MVP Features:**
- Expert directory với profiles
- Consultation request system
- Ticket routing
- Summary reports (with consent)

**Future (Phase 2+):**
- Video call integration
- Calendar booking
- Payment processing

## 3. Tech Stack

### 3.1. Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + CSS Variables
- **Animation:** Framer Motion
- **State:** Zustand / Jotai

### 3.2. Backend
- **Platform:** Supabase
  - Authentication (email/OAuth)
  - PostgreSQL Database
  - Edge Functions
  - Realtime subscriptions
- **AI:** OpenAI / Claude API

### 3.3. Infrastructure
- **Hosting:** Vercel
- **Analytics:** PostHog / Loglib
- **Error Tracking:** Sentry
- **Payments (Phase 2):** Stripe

## 4. Implementation Steps

### STEP 1 — Product Framing & Safety Design ✅
- Design System (playful + mint)
- Game Map levels definition
- Safety guidelines documentation
- Badge system framework

### STEP 2 — Database Schema & Mission Engine Core
- Supabase schema (users, missions, logs, badges)
- Mission Recommendation Engine (rule-based)
- Seed data for missions

### STEP 3 — Gamified Missions UI
- Missions Hub với level navigation
- Mission Detail với step-by-step guide
- Pre/post mood logging
- Playful animations

### STEP 4 — Assessment Center & Stress Profile
- Test UI với progress indicator
- Scoring engine
- Stress Profile dashboard
- Integration với Mission Engine

### STEP 5 — AI Therapist Chatbot
- Chat UI (mobile-optimized)
- Chat router và response generation
- Safety guard implementation
- Mission suggestion integration

### STEP 6 — Expert Connect API
- Expert database và profiles
- Request consultation flow
- Notification system

### STEP 7 — Analytics, Gamification & Polishing
- Badge earning logic
- Streak tracking
- Weekly reflection
- Performance optimization
- Accessibility audit

## 5. Design System Summary

| Property | Value |
|----------|-------|
| **UI Style** | Playful |
| **Primary Color** | Mint (#34D399 → #10B981) |
| **Accent 1** | Sky Blue (trust) |
| **Accent 2** | Pastel Yellow (warmth) |
| **Heading Font** | Poppins / Baloo 2 |
| **Body Font** | Inter / Be Vietnam Pro |
| **Border Radius** | 16-24px (soft, friendly) |
| **Shadows** | Soft blur, mint-tinted |
| **Motion** | Gentle, purposeful |

## 6. File Structure

```
/stress-app/
├── app/                      # Next.js App Router
│   ├── (public)/            # Landing, pricing
│   ├── (app)/               # Authenticated routes
│   │   ├── dashboard/
│   │   ├── missions/
│   │   ├── assessments/
│   │   ├── chat/
│   │   ├── experts/
│   │   └── settings/
│   └── api/                 # Route handlers
├── components/
│   ├── ui/                  # Shared UI components
│   ├── layout/              # App shell
│   ├── missions/
│   ├── assessments/
│   ├── chat/
│   └── experts/
├── lib/
│   ├── config/              # Design system, constants
│   ├── db/                  # Supabase client, queries
│   ├── ai/                  # Chatbot, recommendations
│   ├── gamification/        # Levels, badges, scoring
│   ├── assessments/         # Test definitions, scoring
│   └── utils/
├── supabase/
│   ├── migrations/
│   └── seed/
└── docs/
    ├── BLUEPRINT.md
    └── SAFETY-GUIDELINES.md
```

## 7. References

- [Safety Guidelines](./SAFETY-GUIDELINES.md)
- [Design System](/lib/config/design-system.ts)
- [Mission Levels](/lib/gamification/levels.ts)
- [Badge Definitions](/lib/gamification/badges.ts)
