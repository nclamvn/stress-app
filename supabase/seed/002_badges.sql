-- ============================================================================
-- SEED DATA: Badges
-- Matches BADGES from badges.ts
-- ============================================================================

INSERT INTO badges (id, label, description, encouragement, icon, level, category, criteria_type, criteria_payload, display_order, is_hidden) VALUES
  -- Getting Started
  ('first_mission', 'Bước Đầu Tiên', 'Hoàn thành nhiệm vụ đầu tiên trong hành trình chăm sóc bản thân.', 'Bạn đã sẵn sàng bắt đầu hành trình!', '🌱', 'bronze', 'getting_started', 'missions_completed', '{"value": 1}', 0, FALSE),
  ('first_assessment', 'Hiểu Bản Thân', 'Hoàn thành bài đánh giá đầu tiên để hiểu rõ hơn về trạng thái của mình.', 'Hãy làm một bài test để hiểu mình hơn!', '🔍', 'bronze', 'getting_started', 'assessment_completed', '{"value": 1}', 1, FALSE),
  ('profile_complete', 'Giới Thiệu Bản Thân', 'Hoàn thiện hồ sơ cá nhân để nhận gợi ý phù hợp hơn.', 'Hoàn thiện hồ sơ để mình hiểu bạn hơn!', '✨', 'bronze', 'getting_started', 'profile_completed', '{"value": 1}', 2, FALSE),

  -- Breathing
  ('breathing_beginner', 'Người Tập Thở', 'Bắt đầu làm quen với các bài tập hít thở sâu và chậm.', 'Còn vài bài tập thở nữa thôi!', '🌬️', 'bronze', 'breathing', 'missions_with_tag', '{"value": 3, "tagId": "breathing"}', 0, FALSE),
  ('breathing_consistent', 'Hơi Thở Đều Đặn', 'Duy trì thói quen luyện tập hơi thở trong 2 tuần.', 'Tiếp tục tập thở mỗi ngày nhé!', '🍃', 'silver', 'breathing', 'missions_with_tag', '{"value": 10, "tagId": "breathing", "timeframeDays": 14}', 1, FALSE),
  ('breathing_master', 'Bậc Thầy Hơi Thở', 'Hơi thở đã trở thành công cụ đắc lực của bạn.', 'Bạn sắp trở thành chuyên gia hơi thở!', '🧘', 'gold', 'breathing', 'missions_with_tag', '{"value": 30, "tagId": "breathing", "timeframeDays": 60}', 2, FALSE),

  -- Consistency
  ('three_day_streak', 'Ba Ngày Kiên Trì', 'Bạn đã dành thời gian cho mình trong 3 ngày liên tiếp.', 'Chỉ còn một ngày nữa là đạt 3 ngày liên tiếp!', '🔥', 'bronze', 'consistency', 'streak_days', '{"value": 3}', 0, FALSE),
  ('weekly_warrior', 'Tuần Kiên Trì', 'Một tuần không bỏ quên bản thân – thật đáng tự hào!', 'Tiếp tục streak để đạt 7 ngày!', '📅', 'silver', 'consistency', 'streak_days', '{"value": 7}', 1, FALSE),
  ('monthly_champion', 'Tháng Bền Bỉ', 'Một tháng liên tục chăm sóc bản thân. Bạn thật tuyệt vời!', 'Bạn đang trên đường đến streak 30 ngày!', '🏆', 'gold', 'consistency', 'streak_days', '{"value": 30}', 2, FALSE),
  ('hundred_missions', 'Trăm Bước Chân', 'Hoàn thành 100 nhiệm vụ – mỗi bước đều đáng giá.', 'Bạn đang tiến đến cột mốc 100 nhiệm vụ!', '💯', 'gold', 'consistency', 'missions_completed', '{"value": 100}', 3, FALSE),

  -- Kindness
  ('first_kindness', 'Hành Động Tử Tế', 'Thực hiện hành động tử tế đầu tiên với người khác.', 'Hãy thử một nhiệm vụ về lòng tốt!', '💖', 'bronze', 'kindness', 'missions_at_level', '{"value": 1, "levelId": "COMMUNITY"}', 0, FALSE),
  ('kindness_hero', 'Anh Hùng Tử Tế', 'Lan tỏa sự tử tế đến nhiều người xung quanh.', 'Tiếp tục lan tỏa sự tử tế nhé!', '🦸', 'silver', 'kindness', 'missions_at_level', '{"value": 10, "levelId": "COMMUNITY"}', 1, FALSE),

  -- Social
  ('social_first_step', 'Bước Ra Thế Giới', 'Dám mở lòng kết nối với người khác.', 'Thử một nhiệm vụ có tương tác xã hội!', '👋', 'bronze', 'social', 'missions_with_tag', '{"value": 1, "tagId": "social"}', 0, FALSE),
  ('community_contributor', 'Người Kết Nối', 'Xây dựng nhiều mối quan hệ có ý nghĩa.', 'Bạn đang xây dựng những kết nối tuyệt vời!', '🤝', 'silver', 'social', 'missions_with_tag', '{"value": 10, "tagId": "social"}', 1, FALSE),

  -- Growth
  ('reflection_starter', 'Người Quan Sát', 'Bắt đầu hành trình tự nhìn lại và hiểu mình.', 'Viết nhật ký giúp bạn hiểu mình hơn!', '📝', 'bronze', 'growth', 'missions_with_tag', '{"value": 3, "tagId": "journaling"}', 0, FALSE),
  ('growth_mindset', 'Tư Duy Phát Triển', 'Hoàn thành các nhiệm vụ khó, chứng minh sự cam kết với bản thân.', 'Bạn đang sẵn sàng cho những thử thách lớn hơn!', '🌟', 'gold', 'growth', 'missions_at_level', '{"value": 10, "levelId": "HARD"}', 1, FALSE),

  -- Self Compassion
  ('self_compassion_seed', 'Hạt Mầm Tự Thương', 'Bắt đầu học cách dịu dàng hơn với chính mình.', 'Hãy thử các bài tập về tự thương!', '🌸', 'bronze', 'self_compassion', 'missions_with_tag', '{"value": 3, "tagId": "self_compassion"}', 0, FALSE),
  ('inner_friend', 'Người Bạn Bên Trong', 'Bạn đã học được cách đối xử với mình như một người bạn tốt.', 'Tiếp tục chăm sóc mình như một người bạn!', '🤗', 'silver', 'self_compassion', 'missions_with_tag', '{"value": 15, "tagId": "self_compassion"}', 1, FALSE),

  -- Explorer
  ('tag_explorer', 'Nhà Thám Hiểm', 'Khám phá nhiều loại nhiệm vụ khác nhau.', 'Thử những loại nhiệm vụ mới nhé!', '🧭', 'silver', 'explorer', 'unique_tags_tried', '{"value": 10}', 0, FALSE),
  ('level_explorer', 'Người Đi Xa', 'Trải nghiệm tất cả các cấp độ nhiệm vụ.', 'Hãy thử tất cả các cấp độ nhiệm vụ!', '🗺️', 'bronze', 'explorer', 'unique_levels_tried', '{"value": 5}', 1, FALSE)

ON CONFLICT (id) DO UPDATE SET
  label = EXCLUDED.label,
  description = EXCLUDED.description,
  encouragement = EXCLUDED.encouragement,
  icon = EXCLUDED.icon,
  level = EXCLUDED.level,
  category = EXCLUDED.category,
  criteria_type = EXCLUDED.criteria_type,
  criteria_payload = EXCLUDED.criteria_payload,
  display_order = EXCLUDED.display_order,
  is_hidden = EXCLUDED.is_hidden;
