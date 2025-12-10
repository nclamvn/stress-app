-- ============================================================================
-- SEED DATA: Mission Tags
-- Matches MissionTagId from levels.ts
-- ============================================================================

INSERT INTO mission_tags (id, label, description, icon, related_tags) VALUES
  ('breathing', 'Hơi thở', 'Các bài tập điều hòa hơi thở, giúp kích hoạt hệ thần kinh phó giao cảm', '🌬️', ARRAY['grounding', 'mindfulness']),
  ('grounding', 'Grounding', 'Kỹ thuật neo mình vào hiện tại thông qua các giác quan', '🌍', ARRAY['breathing', 'mindfulness', 'body']),
  ('body', 'Cơ thể', 'Vận động, giãn cơ, và các kỹ thuật thư giãn cơ thể', '🧘', ARRAY['breathing', 'grounding']),
  ('cognitive', 'Nhận thức', 'Làm việc với suy nghĩ, thách thức niềm tin tiêu cực', '🧠', ARRAY['journaling', 'self_compassion']),
  ('social', 'Xã hội', 'Kết nối với người khác, xây dựng mối quan hệ', '👥', ARRAY['meaning', 'gratitude']),
  ('meaning', 'Ý nghĩa', 'Khám phá mục đích, giá trị và di sản cá nhân', '🎯', ARRAY['social', 'journaling', 'self_compassion']),
  ('digital_detox', 'Digital Detox', 'Nghỉ ngơi khỏi màn hình, sử dụng công nghệ có ý thức', '📵', ARRAY['mindfulness', 'nature']),
  ('self_compassion', 'Tự thương', 'Dịu dàng với bản thân, làm việc với inner critic', '💝', ARRAY['cognitive', 'journaling', 'meaning']),
  ('gratitude', 'Biết ơn', 'Nhận ra và trân trọng những điều tốt đẹp', '🙏', ARRAY['journaling', 'social', 'mindfulness']),
  ('creativity', 'Sáng tạo', 'Thể hiện bản thân qua nghệ thuật, âm nhạc, viết lách', '🎨', ARRAY['journaling', 'mindfulness']),
  ('nature', 'Thiên nhiên', 'Hoạt động ngoài trời, kết nối với môi trường tự nhiên', '🌳', ARRAY['body', 'mindfulness', 'grounding']),
  ('mindfulness', 'Chánh niệm', 'Ý thức về hiện tại, quan sát không phán xét', '🧘‍♀️', ARRAY['breathing', 'grounding', 'gratitude']),
  ('journaling', 'Viết nhật ký', 'Ghi chép suy nghĩ, cảm xúc, và trải nghiệm', '📝', ARRAY['cognitive', 'self_compassion', 'gratitude']),
  ('sleep', 'Giấc ngủ', 'Cải thiện chất lượng giấc ngủ và thói quen nghỉ ngơi', '😴', ARRAY['breathing', 'body', 'digital_detox']),
  ('nutrition', 'Dinh dưỡng', 'Ăn uống có ý thức, hydrate, và chăm sóc cơ thể từ bên trong', '🥗', ARRAY['mindfulness', 'body']),
  ('boundaries', 'Ranh giới', 'Học cách nói không, bảo vệ năng lượng cá nhân', '🛡️', ARRAY['self_compassion', 'cognitive', 'social'])
ON CONFLICT (id) DO UPDATE SET
  label = EXCLUDED.label,
  description = EXCLUDED.description,
  icon = EXCLUDED.icon,
  related_tags = EXCLUDED.related_tags;
