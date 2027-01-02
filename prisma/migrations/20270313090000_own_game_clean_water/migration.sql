-- Chip Lọc Nước Sạch (g9k-clean-water): điểm cao hơn là tốt hơn. Chỉ thêm hàng.
INSERT INTO "GameCuration" ("gameSlug", "shelf", "ageRating", "primarySkill", "scoreOrder", "hasResultSdk")
VALUES ('g9k-clean-water', 'SHELF', 'ALL', 'LOGIC', 'DESC', true)
ON CONFLICT ("gameSlug") DO NOTHING;
