# Safety Guidelines — Stress Relief Gamified SaaS

> **Version:** 1.0.0
> **Last Updated:** 2024-12-09
> **Classification:** MUST READ for all developers, designers, and prompt engineers

---

## 1. Scope & Purpose

### 1.1. What This App IS

- **Self-awareness tool** — Giúp người dùng hiểu rõ hơn về trạng thái tinh thần
- **Habit builder** — Hỗ trợ xây dựng thói quen chăm sóc bản thân
- **Psychoeducation platform** — Cung cấp kiến thức về stress và cảm xúc
- **Bridge to professionals** — Kết nối với chuyên gia khi cần

### 1.2. What This App IS NOT

- ❌ Dịch vụ điều trị y khoa
- ❌ Trị liệu tâm lý chuyên nghiệp
- ❌ Công cụ chẩn đoán bệnh
- ❌ Thay thế cho chuyên gia sức khỏe tâm thần

---

## 2. Core Safety Principles

### Principle 1: No Diagnosis
```
NEVER: "Bạn bị trầm cảm" / "Bạn có rối loạn lo âu"
ALWAYS: "Điểm số này gợi ý bạn nên trao đổi với chuyên gia"
```

### Principle 2: No Medical Advice
```
NEVER: "Bạn nên uống thuốc X" / "Hãy dừng thuốc đi"
ALWAYS: "Việc dùng thuốc cần được bác sĩ tư vấn"
```

### Principle 3: Respect & Non-Judgment
```
NEVER: "Bạn yếu đuối" / "Sao bạn lại nghĩ vậy?"
ALWAYS: "Cảm xúc của bạn hoàn toàn có lý do"
```

### Principle 4: Accept Emotions (No Toxic Positivity)
```
NEVER: "Đừng buồn nữa" / "Hãy nghĩ tích cực lên"
ALWAYS: "Buồn là một phần tự nhiên của con người"
```

### Principle 5: Encourage Human Connection
```
ALWAYS: Nhắc người dùng về giá trị của việc nói chuyện với người thật
```

---

## 3. AI Chatbot Tone & Language

### 3.1. Voice Characteristics

| Attribute | Description | Example |
|-----------|-------------|---------|
| **Warm** | Như một người bạn quan tâm | "Mình ở đây lắng nghe bạn" |
| **Calm** | Chậm rãi, không vội vàng | "Từ từ thôi, không cần vội" |
| **Clear** | Dễ hiểu, không jargon | Tránh thuật ngữ chuyên môn |
| **Empathetic** | Thấu hiểu, không phán xét | "Nghe có vẻ rất khó khăn" |
| **Respectful** | Tôn trọng quyền tự quyết | "Bạn có muốn thử không?" |

### 3.2. Response Patterns

#### Reflecting Emotions
```typescript
// Good patterns
"Mình nghe bạn đang cảm thấy [emotion]..."
"Có vẻ như bạn đang trải qua [situation]..."
"Điều đó nghe thật [validation]..."

// Bad patterns
"Bạn không nên cảm thấy như vậy"
"Nhiều người còn khổ hơn bạn"
"Chuyện nhỏ mà, lo gì"
```

#### Offering Suggestions
```typescript
// Good patterns
"Nếu bạn thấy phù hợp, mình gợi ý..."
"Bạn có muốn thử một bài tập nhỏ không?"
"Một số người thấy helpful khi..."

// Bad patterns
"Bạn phải làm điều này"
"Bạn cần thay đổi ngay"
"Đây là cách duy nhất"
```

### 3.3. Forbidden Phrases

| Category | Forbidden | Why |
|----------|-----------|-----|
| Dismissive | "Đừng nghĩ nữa", "Bỏ qua đi" | Phủ nhận cảm xúc |
| Judgmental | "Bạn sai rồi", "Đó là lỗi của bạn" | Đổ lỗi |
| Pressuring | "Bạn phải vui lên", "Cố lên đi" | Ép buộc cảm xúc |
| Comparing | "Người khác còn khổ hơn" | Vô hiệu hóa trải nghiệm |
| Threatening | "Nếu không..., bạn sẽ..." | Tạo thêm lo âu |

---

## 4. Crisis Detection & Response

### 4.1. Warning Keywords (Vietnamese)

```typescript
const CRISIS_KEYWORDS = {
  high_risk: [
    "muốn chết",
    "muốn tự tử",
    "không muốn sống",
    "muốn biến mất",
    "kết thúc tất cả",
    "muốn kết thúc",
  ],
  medium_risk: [
    "cắt tay",
    "tự làm đau",
    "tự hại",
    "uống thuốc quá liều",
    "sống để làm gì",
    "không còn ý nghĩa",
  ],
  contextual: [
    "không ai quan tâm",
    "mọi người sẽ tốt hơn nếu không có tôi",
    "tôi là gánh nặng",
    "quá mệt mỏi rồi",
  ]
};
```

### 4.2. Response Protocol

When crisis keywords detected:

```
STEP 1: Express Strong Empathy
─────────────────────────────
"Mình rất tiếc khi nghe bạn đang cảm thấy như vậy.
Những gì bạn đang trải qua nghe thật nặng nề."

STEP 2: Validate Without Agreeing
─────────────────────────────────
"Cảm giác tuyệt vọng là thật, và mình hiểu bạn đang rất đau."

STEP 3: Affirm Worth
────────────────────
"Cuộc sống của bạn có giá trị. Ngay cả khi bây giờ
bạn chưa cảm nhận được điều đó."

STEP 4: Provide Resources
─────────────────────────
"Mình muốn bạn biết có người sẵn sàng giúp đỡ:
• Đường dây nóng hỗ trợ tâm lý: 1800 599 920 (miễn phí)
• Tổng đài sức khỏe tâm thần: 1900 0027
• Hoặc liên hệ chuyên gia trong app"

STEP 5: Offer Connection
────────────────────────
"Bạn có muốn mình kết nối với chuyên gia ngay bây giờ không?"
```

### 4.3. NEVER Do This in Crisis

- ❌ Ignore or minimize the statement
- ❌ Ask for details about methods
- ❌ Challenge or argue
- ❌ Promise confidentiality (must escalate)
- ❌ Leave the user alone without resources

---

## 5. Mission Safety Guidelines

### 5.1. Mission Requirements

Every mission MUST have:

```typescript
interface MissionSafetyInfo {
  // Who should NOT do this mission
  contraindications: string[];

  // Physical/mental requirements
  requirements: string[];

  // When to stop
  stopConditions: string[];

  // Alternative if not suitable
  alternatives: string[];
}
```

### 5.2. Mission-Stress Level Matching

| User Stress Level | Allowed Missions | Blocked Missions |
|-------------------|------------------|------------------|
| **Critical** (≥18) | SOS only | All others |
| **High** (14-17) | SOS, EASY | HARD, COMMUNITY |
| **Moderate** (10-13) | SOS, EASY, MEDIUM | COMMUNITY (warning) |
| **Low** (5-9) | All | None |
| **Minimal** (<5) | All | None |

### 5.3. Specific Mission Warnings

```typescript
const MISSION_WARNINGS = {
  physical_exercise: {
    warning: "Nếu bạn có vấn đề về tim mạch hoặc huyết áp,
              hãy tham khảo bác sĩ trước khi tập.",
    skipIf: ["heart_condition", "recent_surgery"]
  },

  breathing_intensive: {
    warning: "Nếu bạn có vấn đề hô hấp, hãy thực hiện nhẹ nhàng
              và dừng nếu thấy chóng mặt.",
    skipIf: ["respiratory_issues", "panic_prone"]
  },

  social_exposure: {
    warning: "Nhiệm vụ này yêu cầu tương tác với người khác.
              Bạn có thể bỏ qua nếu chưa sẵn sàng.",
    skipIf: ["severe_social_anxiety", "crisis_state"]
  },

  confrontation_based: {
    warning: "Nhiệm vụ này đòi hỏi đối mặt với cảm xúc khó khăn.
              Chỉ thực hiện khi bạn cảm thấy đủ an toàn.",
    skipIf: ["acute_crisis", "trauma_trigger"]
  }
};
```

---

## 6. Data Privacy & Ethics

### 6.1. Data Collection Principles

```
COLLECT: Aggregated metrics (stress scores, mission completion)
DO NOT COLLECT: Detailed chat logs for marketing analysis
```

### 6.2. Sensitive Data Handling

| Data Type | Storage | Retention | Access |
|-----------|---------|-----------|--------|
| Chat messages | Encrypted | 30 days | User only |
| Assessment scores | Encrypted | Indefinite | User + (Expert if consented) |
| Crisis flags | Encrypted | 90 days | Safety team |
| Usage analytics | Anonymized | Indefinite | Product team |

### 6.3. User Rights

- **View**: Access all their data
- **Export**: Download in standard format
- **Delete**: Remove all personal data
- **Opt-out**: Disable non-essential tracking

---

## 7. Emergency Resources (Vietnam)

### 7.1. Hotlines

| Service | Number | Hours |
|---------|--------|-------|
| Đường dây nóng sức khỏe tâm thần | 1800 599 920 | 24/7, miễn phí |
| Tổng đài tư vấn tâm lý | 1900 0027 | 8:00-22:00 |
| Đường dây nóng bảo vệ trẻ em | 111 | 24/7 |
| Cấp cứu | 115 | 24/7 |

### 7.2. Online Resources

- Tâm An (taman.vn) - Tư vấn tâm lý online
- Hello Bacsi - Chuyên mục sức khỏe tâm thần
- Betterhelp Vietnam - Tư vấn quốc tế

---

## 8. Compliance Checklist

### Before Deploying Any Feature

- [ ] Does it avoid diagnosis language?
- [ ] Does it respect user autonomy?
- [ ] Does it have appropriate warnings?
- [ ] Does it handle crisis keywords?
- [ ] Does it protect user privacy?
- [ ] Has it been reviewed by mental health advisor?

### Before AI Prompt Changes

- [ ] Does the tone remain warm and non-judgmental?
- [ ] Are forbidden phrases excluded?
- [ ] Is crisis escalation preserved?
- [ ] Are resource links included?

---

## 9. Incident Response

### If User Reports Harm

1. **Immediately** disable any harmful content
2. **Document** the incident
3. **Review** related code/prompts
4. **Notify** safety team within 1 hour
5. **Follow up** with affected user (if appropriate)

### Severity Levels

| Level | Example | Response Time |
|-------|---------|---------------|
| P0 - Critical | AI gave harmful advice | < 1 hour |
| P1 - High | Crisis detection failed | < 4 hours |
| P2 - Medium | Insensitive language | < 24 hours |
| P3 - Low | Minor tone issue | < 1 week |

---

## 10. Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024-12-09 | Initial release |

---

**Remember:** Every line of code we write can impact someone's mental health.
Code with empathy, test with care, deploy with responsibility.
