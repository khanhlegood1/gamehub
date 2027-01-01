-- 9 Ô Kính Nhiệm Màu (g9k-glass-story, docs/nghiep-vu/164): điểm cao hơn là tốt hơn. Chỉ thêm hàng.
INSERT INTO "GameCuration" ("gameSlug", "shelf", "ageRating", "primarySkill", "secondarySkill", "scoreOrder", "hasResultSdk")
VALUES ('g9k-glass-story', 'SHELF', 'ALL', 'LOGIC', 'CREATIVITY', 'DESC', true)
ON CONFLICT ("gameSlug") DO NOTHING;
