-- Chip Lọc Nước Sạch: một dòng tuyển chọn, lên kệ, mọi tuổi, có SDK điểm, điểm cao hơn là tốt hơn.
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM "GameCuration" WHERE "gameSlug" = 'g9k-clean-water' AND "shelf"::text = 'SHELF'
        AND "ageRating"::text = 'ALL' AND "scoreOrder"::text = 'DESC' AND "hasResultSdk" AND "primarySkill" = 'LOGIC') THEN
        RAISE EXCEPTION 'clean water: wrong or missing curation row';
    END IF;
END $$;
