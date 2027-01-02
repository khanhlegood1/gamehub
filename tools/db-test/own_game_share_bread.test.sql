DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM "GameCuration" WHERE "gameSlug" = 'g9k-share-bread' AND "hasResultSdk" AND "scoreOrder"::text = 'DESC') THEN
        RAISE EXCEPTION 'share bread: wrong or missing curation row';
    END IF;
END $$;
