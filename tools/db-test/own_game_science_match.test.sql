DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM "GameCuration" WHERE "gameSlug" = 'g9k-science-match' AND "hasResultSdk" AND "scoreOrder"::text = 'DESC') THEN
        RAISE EXCEPTION 'science match: wrong or missing curation row';
    END IF;
END $$;
