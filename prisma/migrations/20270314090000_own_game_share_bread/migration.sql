-- Năm Chiếc Bánh Hai Con Cá (g9k-share-bread, docs/nghiep-vu/166): điểm cao hơn là tốt hơn. Chỉ thêm hàng.
INSERT INTO "GameCuration" ("gameSlug", "shelf", "ageRating", "primarySkill", "secondarySkill", "scoreOrder", "hasResultSdk")
VALUES ('g9k-share-bread', 'SHELF', 'ALL', 'REFLEX', 'LOGIC', 'DESC', true)
ON CONFLICT ("gameSlug") DO NOTHING;
