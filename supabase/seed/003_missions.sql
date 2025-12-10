-- ============================================================================
-- SEED DATA: Missions
-- Sample missions across all levels
-- ============================================================================

-- ============================================================================
-- SOS LEVEL - Emergency Relief (2-10 minutes)
-- ============================================================================

INSERT INTO missions (code, title, short_description, detailed_instructions, level_id, tags, estimated_duration_min, stress_min, stress_max, safety_notes, unlock_condition_type) VALUES

-- Breathing SOS
('SOS_478_BREATHING', 'Thở 4-7-8', 'Kỹ thuật thở giúp bình tĩnh trong vài phút',
'## Cách thực hiện

1. **Chuẩn bị**: Ngồi hoặc nằm thoải mái
2. **Hít vào**: Đếm đến 4 trong đầu
3. **Giữ hơi**: Đếm đến 7
4. **Thở ra**: Đếm đến 8 (thở ra chậm qua miệng)
5. **Lặp lại**: 4-8 lần

## Lưu ý
- Không cố sức nếu thấy chóng mặt
- Thở nhẹ nhàng, tự nhiên
- Có thể điều chỉnh nhịp đếm cho phù hợp',
'SOS', ARRAY['breathing', 'grounding'], 3, 60, 100,
'Dừng lại nếu thấy chóng mặt hoặc khó thở. Người có vấn đề hô hấp nên thực hiện nhẹ nhàng.',
'none'),

('SOS_BOX_BREATHING', 'Thở Vuông (Box Breathing)', 'Kỹ thuật thở đều 4 nhịp giúp cân bằng',
'## Cách thực hiện

1. **Hít vào**: 4 giây
2. **Giữ**: 4 giây
3. **Thở ra**: 4 giây
4. **Giữ**: 4 giây
5. **Lặp lại**: 4-8 vòng

## Hình dung
Tưởng tượng bạn đang vẽ một hình vuông trong đầu, mỗi cạnh là một bước.

## Mẹo
Kỹ thuật này được lính đặc nhiệm sử dụng để giữ bình tĩnh trong tình huống căng thẳng.',
'SOS', ARRAY['breathing', 'grounding'], 4, 50, 100,
'Không phù hợp nếu bạn đang gặp vấn đề hô hấp nghiêm trọng.',
'none'),

-- Grounding SOS
('SOS_54321_GROUNDING', 'Grounding 5-4-3-2-1', 'Kỹ thuật neo mình vào hiện tại qua giác quan',
'## Cách thực hiện

Tìm và gọi tên:
- **5** thứ bạn **NHÌN** thấy
- **4** thứ bạn **CHẠM** được
- **3** thứ bạn **NGHE** thấy
- **2** thứ bạn **NGỬI** được
- **1** thứ bạn **NẾM** được

## Ví dụ
"Tôi thấy cây xanh, cái bàn, điện thoại, cửa sổ, đèn..."
"Tôi chạm được ghế mát lạnh, áo mềm, tóc mượt, da tay..."

## Tại sao hiệu quả?
Kỹ thuật này đưa sự chú ý của bạn ra khỏi lo lắng và về với thực tại.',
'SOS', ARRAY['grounding', 'mindfulness'], 5, 50, 100,
NULL,
'none'),

('SOS_COLD_WATER', 'Nước Lạnh & Diving Reflex', 'Kích hoạt phản xạ lặn để làm chậm nhịp tim',
'## Cách thực hiện

**Cách 1 - Rửa mặt:**
1. Mở nước lạnh
2. Úp mặt vào nước lạnh 15-30 giây
3. Hoặc vỗ nước lạnh lên mặt nhiều lần

**Cách 2 - Khăn lạnh:**
1. Ngâm khăn vào nước lạnh
2. Đắp lên mặt, đặc biệt vùng quanh mắt và mũi
3. Giữ 30-60 giây

## Khoa học
Đây là "diving reflex" - phản xạ tự nhiên giúp làm chậm nhịp tim khi tiếp xúc nước lạnh.',
'SOS', ARRAY['body', 'grounding'], 2, 70, 100,
'Không phù hợp với người có vấn đề tim mạch nghiêm trọng. Sử dụng nước mát, không quá lạnh.',
'none'),

('SOS_PROGRESSIVE_MUSCLE', 'Thư Giãn Cơ Nhanh', 'Căng và thả các nhóm cơ để xả stress',
'## Cách thực hiện nhanh

1. **Bàn tay**: Nắm chặt 5 giây → thả
2. **Vai**: Nhún vai lên tai 5 giây → thả
3. **Mặt**: Nhăn mặt 5 giây → thả
4. **Toàn thân**: Căng tất cả 5 giây → thả hoàn toàn

## Lưu ý
- Căng vừa phải, không quá mạnh
- Chú ý cảm giác khác biệt giữa căng và thả
- Thở đều trong suốt quá trình',
'SOS', ARRAY['body', 'grounding'], 5, 50, 100,
'Cẩn thận nếu bạn có chấn thương cơ hoặc đau nhức.',
'none'),

-- ============================================================================
-- EASY LEVEL - Daily Habits (3-15 minutes)
-- ============================================================================

('EASY_MORNING_GRATITUDE', 'Ba Điều Biết Ơn Buổi Sáng', 'Bắt đầu ngày mới bằng lòng biết ơn',
'## Cách thực hiện

Mỗi sáng, viết hoặc nói thành tiếng:
1. **Một điều** bạn biết ơn về **bản thân**
2. **Một điều** bạn biết ơn về **người khác**
3. **Một điều** bạn biết ơn về **cuộc sống**

## Ví dụ
- "Tôi biết ơn vì tôi đã dậy đúng giờ hôm nay"
- "Tôi biết ơn vì mẹ đã gọi điện hỏi thăm"
- "Tôi biết ơn vì thời tiết đẹp"

## Mẹo
Điều nhỏ cũng đáng trân trọng. Không cần phải là điều lớn lao.',
'EASY', ARRAY['gratitude', 'journaling', 'mindfulness'], 5, 0, 80,
NULL,
'none'),

('EASY_MINDFUL_BREATHING', 'Thở Chánh Niệm 5 Phút', 'Dành 5 phút chỉ tập trung vào hơi thở',
'## Cách thực hiện

1. **Ngồi thoải mái**, lưng thẳng nhẹ
2. **Nhắm mắt** hoặc nhìn xuống
3. **Chú ý** đến hơi thở tự nhiên
4. Khi **tâm trí lang thang**, nhẹ nhàng đưa về hơi thở
5. Tiếp tục trong **5 phút**

## Không cần
- Không cần kiểm soát hơi thở
- Không cần "dừng suy nghĩ"
- Chỉ cần quan sát

## Kết thúc
Từ từ mở mắt, cảm nhận cơ thể, rồi tiếp tục ngày mới.',
'EASY', ARRAY['breathing', 'mindfulness'], 5, 0, 80,
NULL,
'none'),

('EASY_BODY_SCAN_SHORT', 'Body Scan Ngắn', 'Quét qua cơ thể để nhận biết cảm giác',
'## Cách thực hiện

1. Ngồi hoặc nằm thoải mái
2. Bắt đầu từ **đỉnh đầu**, nhận biết cảm giác
3. Di chuyển xuống: **mặt → cổ → vai → ngực**
4. Tiếp tục: **bụng → lưng → hông**
5. Cuối cùng: **chân → bàn chân → ngón chân**

## Chú ý
- Không phán xét cảm giác (đau, tê, ấm, mát...)
- Chỉ nhận biết và tiếp tục di chuyển
- Thở đều trong suốt quá trình',
'EASY', ARRAY['body', 'mindfulness', 'grounding'], 7, 0, 80,
NULL,
'none'),

('EASY_GLASS_WATER', 'Uống Nước Chánh Niệm', 'Thực hành chánh niệm qua việc uống nước',
'## Cách thực hiện

1. **Rót nước** vào cốc, quan sát dòng nước
2. **Cầm cốc**, cảm nhận nhiệt độ, trọng lượng
3. **Nhìn nước**, quan sát ánh sáng phản chiếu
4. **Đưa lên môi**, cảm nhận viền cốc
5. **Uống từng ngụm nhỏ**, cảm nhận nước chảy qua cổ họng
6. **Cảm ơn** nguồn nước và cơ thể

## Ý nghĩa
Biến hành động thường ngày thành cơ hội thực hành chánh niệm.',
'EASY', ARRAY['mindfulness', 'nutrition', 'gratitude'], 3, 0, 100,
NULL,
'none'),

('EASY_STRETCH_BREAK', 'Giãn Cơ 5 Phút', 'Những động tác giãn cơ đơn giản tại chỗ',
'## Các động tác

1. **Cổ**: Nghiêng trái-phải, mỗi bên 15 giây
2. **Vai**: Xoay vai 10 vòng mỗi chiều
3. **Lưng**: Vặn người nhẹ nhàng
4. **Tay**: Đan tay, duỗi lên cao
5. **Chân**: Đứng, giơ gối, mỗi chân 10 giây

## Lưu ý
- Không giật mạnh
- Thở đều
- Dừng nếu đau',
'EASY', ARRAY['body', 'grounding'], 5, 0, 80,
'Cẩn thận nếu bạn có chấn thương hoặc đau nhức cơ khớp.',
'none'),

-- ============================================================================
-- MEDIUM LEVEL - Deeper Practice (10-30 minutes)
-- ============================================================================

('MEDIUM_JOURNAL_EMOTIONS', 'Nhật Ký Cảm Xúc', 'Viết ra và khám phá cảm xúc hiện tại',
'## Cách thực hiện

Viết tự do trong 15-20 phút, trả lời các câu hỏi:

1. **Bây giờ tôi đang cảm thấy gì?**
   - Đặt tên cảm xúc (buồn, lo, giận, bực, mệt...)

2. **Cảm xúc này nằm ở đâu trong cơ thể?**
   - Ngực nặng? Vai căng? Bụng quặn?

3. **Điều gì đã gây ra cảm xúc này?**
   - Sự kiện, suy nghĩ, hay tương tác nào?

4. **Cảm xúc này đang cố nói với tôi điều gì?**
   - Nhu cầu nào chưa được đáp ứng?

## Lưu ý
Không có đúng sai trong viết nhật ký. Chỉ cần thật với bản thân.',
'MEDIUM', ARRAY['journaling', 'cognitive', 'self_compassion'], 20, 0, 70,
NULL,
'mission_count'),

('MEDIUM_THOUGHT_CHALLENGE', 'Thách Thức Suy Nghĩ Tiêu Cực', 'Học cách nhìn nhận suy nghĩ khách quan hơn',
'## Cách thực hiện

1. **Ghi lại suy nghĩ** đang làm bạn khó chịu
   - Ví dụ: "Tôi luôn thất bại"

2. **Đặt câu hỏi:**
   - Suy nghĩ này có đúng 100% không?
   - Bằng chứng ủng hộ là gì?
   - Bằng chứng phản bác là gì?
   - Nếu bạn bè nghĩ vậy, tôi sẽ nói gì với họ?

3. **Viết lại** một cách cân bằng hơn
   - Ví dụ: "Tôi đã gặp khó khăn vài lần, nhưng cũng có lúc tôi thành công"

## Mục tiêu
Không phải "suy nghĩ tích cực" mà là suy nghĩ THỰC TẾ hơn.',
'MEDIUM', ARRAY['cognitive', 'journaling', 'self_compassion'], 15, 0, 70,
'Nếu suy nghĩ liên quan đến tự hại, hãy nói chuyện với chuyên gia thay vì tự thách thức.',
'mission_count'),

('MEDIUM_SELF_COMPASSION_LETTER', 'Viết Thư Cho Bản Thân', 'Viết một bức thư từ bi với chính mình',
'## Cách thực hiện

Viết một bức thư cho bản thân với giọng điệu như đang nói với người bạn thân nhất đang gặp khó khăn.

### Bao gồm:
1. **Công nhận** khó khăn bạn đang trải qua
2. **Nhắc nhở** rằng đau khổ là một phần của con người
3. **Nói lời tử tế** mà bạn cần nghe
4. **Khuyến khích** bản thân một cách chân thành

### Ví dụ mở đầu:
"Gửi [tên mình], mình biết gần đây bạn đang rất vất vả..."

## Sau khi viết
Đọc lại thư như thể đang nhận được từ người bạn thân.',
'MEDIUM', ARRAY['self_compassion', 'journaling', 'cognitive'], 20, 0, 70,
NULL,
'mission_count'),

('MEDIUM_NATURE_WALK', 'Đi Bộ Trong Thiên Nhiên', 'Kết nối với thiên nhiên qua đi bộ chánh niệm',
'## Cách thực hiện

1. **Chọn địa điểm**: Công viên, vườn, hoặc con đường có cây xanh
2. **Để điện thoại** ở chế độ im lặng
3. **Bước chậm**, cảm nhận chân chạm đất
4. **Quan sát** cây cối, bầu trời, côn trùng...
5. **Lắng nghe** tiếng chim, gió, lá xào xạc
6. **Hít thở** không khí tươi mát

## Trong khi đi
- Không cần nghĩ về vấn đề
- Chỉ cần hiện diện
- Để thiên nhiên làm dịu tâm hồn

## Thời gian
15-30 phút là lý tưởng.',
'MEDIUM', ARRAY['nature', 'body', 'mindfulness', 'grounding'], 25, 0, 60,
'Chọn địa điểm an toàn. Mang nước nếu trời nóng.',
'mission_count'),

-- ============================================================================
-- HARD LEVEL - Deep Work (20-60 minutes)
-- ============================================================================

('HARD_FORGIVENESS_REFLECTION', 'Suy Ngẫm Về Tha Thứ', 'Bắt đầu hành trình tha thứ cho bản thân hoặc người khác',
'## Quan trọng
Tha thứ không có nghĩa là:
- Chấp nhận hành vi sai trái
- Quên đi những gì đã xảy ra
- Phải hòa giải với người đó

Tha thứ là: **Giải phóng BẠN** khỏi gánh nặng oán giận.

## Cách thực hiện

1. **Chọn một điều** bạn muốn tha thứ (bắt đầu từ điều nhỏ)

2. **Viết ra:**
   - Điều gì đã xảy ra?
   - Bạn cảm thấy thế nào?
   - Việc này đã ảnh hưởng đến bạn như thế nào?

3. **Suy ngẫm:**
   - Người kia có thể đã hành động từ sự đau khổ của họ không?
   - Giữ oán giận có giúp bạn hạnh phúc hơn không?

4. **Nếu sẵn sàng**, thử nói: "Tôi chọn bắt đầu buông bỏ..."

## Lưu ý
Đây là quá trình, không phải sự kiện. Hãy kiên nhẫn với bản thân.',
'HARD', ARRAY['meaning', 'self_compassion', 'cognitive', 'journaling'], 40, 0, 50,
'Nếu sự việc liên quan đến trauma nặng, hãy thực hiện cùng chuyên gia tâm lý.',
'level_completed'),

('HARD_VALUES_EXPLORATION', 'Khám Phá Giá Trị Cốt Lõi', 'Tìm hiểu những gì thực sự quan trọng với bạn',
'## Cách thực hiện

### Phần 1: Brainstorm (10 phút)
Viết ra tất cả những điều quan trọng với bạn:
- Gia đình, sức khỏe, tự do, sáng tạo, học hỏi, kết nối...

### Phần 2: Chọn lọc (10 phút)
Chọn ra **5 giá trị** quan trọng nhất.

### Phần 3: Xếp hạng (10 phút)
Xếp 5 giá trị theo thứ tự ưu tiên.

### Phần 4: Suy ngẫm (15 phút)
Với mỗi giá trị, viết:
- Tại sao giá trị này quan trọng với tôi?
- Cuộc sống hiện tại có phản ánh giá trị này không?
- Một hành động nhỏ để sống đúng với giá trị này?

## Kết quả
Bạn sẽ có "la bàn nội tại" để định hướng quyết định.',
'HARD', ARRAY['meaning', 'cognitive', 'journaling'], 45, 0, 50,
NULL,
'level_completed'),

('HARD_INNER_CRITIC_DIALOGUE', 'Đối Thoại Với Inner Critic', 'Làm quen và làm việc với giọng nói phê phán bên trong',
'## Inner Critic là gì?
Là giọng nói trong đầu luôn chỉ trích, so sánh, và đánh giá bạn tiêu cực.

## Cách thực hiện

### Bước 1: Nhận diện (10 phút)
- Inner critic thường nói gì với bạn?
- Giọng nói đó giống ai? (cha mẹ, thầy cô, ai đó?)
- Nó thường xuất hiện khi nào?

### Bước 2: Đặt tên (5 phút)
- Đặt cho inner critic một cái tên (VD: "Ông Phê Bình")
- Điều này giúp bạn tách biệt khỏi nó

### Bước 3: Đối thoại (20 phút)
Viết một cuộc đối thoại:
- Inner Critic nói: "..."
- Bạn (với lòng từ bi) đáp: "..."

### Bước 4: Kết thúc
Cảm ơn inner critic vì đã cố bảo vệ bạn, nhưng nhắc nhở rằng bạn cần sự từ bi hơn.',
'HARD', ARRAY['self_compassion', 'cognitive', 'journaling'], 45, 0, 50,
'Nếu inner critic quá mạnh và liên quan đến trauma, hãy làm việc với chuyên gia.',
'level_completed'),

-- ============================================================================
-- COMMUNITY LEVEL - Social Connection (30-180 minutes)
-- ============================================================================

('COMMUNITY_RANDOM_KINDNESS', 'Hành Động Tử Tế Ngẫu Nhiên', 'Làm một điều tốt cho người lạ',
'## Ý tưởng

- Mua cà phê cho người sau trong hàng
- Gửi tin nhắn khen ngợi cho đồng nghiệp
- Nhường chỗ ngồi trên xe buýt
- Giúp ai đó mang đồ nặng
- Gửi thiệp cảm ơn cho người phục vụ
- Donate cho quỹ từ thiện
- Dọn rác ở nơi công cộng

## Lưu ý
- Không cần phải lớn lao
- Không cần người khác biết
- Làm vì niềm vui của việc cho đi

## Sau khi làm
Ghi lại cảm xúc của bạn. Bạn cảm thấy thế nào?',
'COMMUNITY', ARRAY['social', 'meaning', 'gratitude'], 30, 0, 40,
NULL,
'streak'),

('COMMUNITY_RECONNECT_OLD_FRIEND', 'Kết Nối Lại Với Bạn Cũ', 'Liên hệ với một người bạn đã lâu không gặp',
'## Cách thực hiện

1. **Chọn một người** bạn đã lâu không liên lạc
2. **Gửi tin nhắn** chân thành:
   - "Mình nhớ cậu và muốn hỏi thăm..."
   - "Mình vừa nghĩ đến cậu khi..."
   - "Dạo này cậu thế nào?"

3. **Nếu họ phản hồi**, hẹn gặp hoặc gọi điện

## Mẹo
- Không cần lý do đặc biệt
- Đừng để sĩ diện cản trở
- Họ có thể cũng đang nhớ bạn

## Tại sao quan trọng?
Kết nối xã hội là một trong những yếu tố quan trọng nhất cho sức khỏe tinh thần.',
'COMMUNITY', ARRAY['social', 'gratitude'], 45, 0, 40,
NULL,
'streak'),

('COMMUNITY_VOLUNTEER_LOCAL', 'Tình Nguyện Địa Phương', 'Dành thời gian giúp đỡ cộng đồng',
'## Ý tưởng

- **Viện dưỡng lão**: Thăm và trò chuyện với người già
- **Trung tâm trẻ em**: Đọc sách, chơi cùng các em
- **Bếp từ thiện**: Nấu và phát thức ăn
- **Dọn dẹp môi trường**: Tham gia nhóm dọn rác
- **Dạy học miễn phí**: Kèm học sinh khó khăn
- **Hiến máu**: Tại bệnh viện hoặc trung tâm hiến máu

## Cách bắt đầu
1. Tìm tổ chức địa phương cần tình nguyện viên
2. Đăng ký theo khả năng và thời gian của bạn
3. Bắt đầu từ 1-2 giờ/tuần

## Lợi ích
Giúp người khác cũng là giúp chính mình. Cảm giác được đóng góp mang lại ý nghĩa sâu sắc.',
'COMMUNITY', ARRAY['social', 'meaning'], 120, 0, 40,
'Chọn hoạt động phù hợp với sức khỏe và khả năng của bạn.',
'streak')

ON CONFLICT (code) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  detailed_instructions = EXCLUDED.detailed_instructions,
  level_id = EXCLUDED.level_id,
  tags = EXCLUDED.tags,
  estimated_duration_min = EXCLUDED.estimated_duration_min,
  stress_min = EXCLUDED.stress_min,
  stress_max = EXCLUDED.stress_max,
  safety_notes = EXCLUDED.safety_notes,
  unlock_condition_type = EXCLUDED.unlock_condition_type,
  updated_at = NOW();
