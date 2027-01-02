DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM "GameCuration" WHERE "gameSlug" = 'g9k-glass-story' AND "hasResultSdk" AND "scoreOrder"::text = 'DESC') THEN
        RAISE EXCEPTION 'glass story: wrong or missing curation row';
    END IF;
END $$;
