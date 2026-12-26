-- Dấu ấn 9K giai đoạn 1 (20261226160000_dau_an_9k_qr): đợt phát, mã xoay vòng,
-- một người một dấu một đợt, trần số lượng nằm ở tầng ứng dụng, mã thô không lưu.
DO $$
DECLARE
    p1 uuid := gen_random_uuid();
    p2 uuid := gen_random_uuid();
    hx text;
    n int;
    ok boolean;
BEGIN
    INSERT INTO "Player" ("id", "secretHash") VALUES (p1, repeat('a', 64)), (p2, repeat('b', 64));

    -- Đợt phát hợp lệ.
    INSERT INTO "ClaimDrop" ("slug", "title", "emoji", "startsAt", "endsAt", "maxClaims")
    VALUES ('offline-clb-2601', 'Ngày hội Game9K ở trường', '🎮', now() - interval '1 hour', now() + interval '3 hours', 500);

    -- Slug sai định dạng, cửa sổ giờ ngược, trần 0 đều bị chặn.
    FOR n IN 1..3 LOOP
        ok := false;
        BEGIN
            CASE n
            WHEN 1 THEN INSERT INTO "ClaimDrop" ("slug", "title", "startsAt", "endsAt") VALUES ('Bad Slug!', 'X', now(), now() + interval '1 hour');
            WHEN 2 THEN INSERT INTO "ClaimDrop" ("slug", "title", "startsAt", "endsAt") VALUES ('ok-slug', 'X', now() + interval '1 hour', now());
            WHEN 3 THEN INSERT INTO "ClaimDrop" ("slug", "title", "startsAt", "endsAt", "maxClaims") VALUES ('ok-slug', 'X', now(), now() + interval '1 hour', 0);
            END CASE;
        EXCEPTION WHEN check_violation THEN ok := true;
        END;
        IF NOT ok THEN RAISE EXCEPTION 'dau-an: bad drop % was accepted', n; END IF;
    END LOOP;

    -- Mã xoay vòng: chỉ lưu bản băm sha256("<slug>:<6 số>").
    hx := encode(digest('offline-clb-2601:482913', 'sha256'), 'hex');
    INSERT INTO "ClaimCode" ("dropSlug", "codeHash", "expiresAt")
    VALUES ('offline-clb-2601', hx, now() + interval '42 minutes');

    -- Hash không phải hex 64 bị chặn.
    BEGIN
        INSERT INTO "ClaimCode" ("dropSlug", "codeHash", "expiresAt") VALUES ('offline-clb-2601', 'not-a-hash', now());
        RAISE EXCEPTION 'dau-an: bad hash accepted';
    EXCEPTION WHEN check_violation THEN NULL;
    END;

    -- Nhận dấu: tiêu tốn một lượt mã có điều kiện rồi ghi dấu (đúng luồng lib).
    UPDATE "ClaimCode" SET "uses" = "uses" + 1
    WHERE "codeHash" = hx AND "expiresAt" > now() AND ("maxUses" IS NULL OR "uses" < "maxUses");
    INSERT INTO "AttendanceMark" ("playerId", "dropSlug", "idempotencyKey")
    VALUES (p1, 'offline-clb-2601', 'mark:offline-clb-2601:' || p1);

    -- Cùng người nhận lại cùng đợt: bị chặn ở cả khoá idempotency lẫn khoá đôi.
    BEGIN
        INSERT INTO "AttendanceMark" ("playerId", "dropSlug", "idempotencyKey")
        VALUES (p1, 'offline-clb-2601', 'mark:offline-clb-2601:' || p1);
        RAISE EXCEPTION 'dau-an: second mark for same player accepted';
    EXCEPTION WHEN unique_violation THEN NULL;
    END;
    BEGIN
        INSERT INTO "AttendanceMark" ("playerId", "dropSlug", "idempotencyKey")
        VALUES (p1, 'offline-clb-2601', 'khac-key');
        RAISE EXCEPTION 'dau-an: second mark with other key accepted';
    EXCEPTION WHEN unique_violation THEN NULL;
    END;

    -- Người khác vẫn nhận được bằng cùng mã xoay vòng.
    INSERT INTO "AttendanceMark" ("playerId", "dropSlug", "idempotencyKey")
    VALUES (p2, 'offline-clb-2601', 'mark:offline-clb-2601:' || p2);
    SELECT count(*) INTO n FROM "AttendanceMark" WHERE "dropSlug" = 'offline-clb-2601';
    IF n <> 2 THEN RAISE EXCEPTION 'dau-an: expected 2 marks, got %', n; END IF;

    -- Đợt không tồn tại bị khoá ngoại chặn.
    BEGIN
        INSERT INTO "AttendanceMark" ("playerId", "dropSlug", "idempotencyKey")
        VALUES (p1, 'khong-co-dot-nay', 'mark:khong-co-dot-nay:' || p1);
        RAISE EXCEPTION 'dau-an: mark for missing drop accepted';
    EXCEPTION WHEN foreign_key_violation THEN NULL;
    END;

    -- Mã dùng một lần (maxUses=1): lượt thứ hai không tiêu tốn được nữa.
    INSERT INTO "ClaimCode" ("dropSlug", "codeHash", "expiresAt", "maxUses")
    VALUES ('offline-clb-2601', repeat('c', 64), now() + interval '10 minutes', 1);
    UPDATE "ClaimCode" SET "uses" = "uses" + 1
    WHERE "codeHash" = repeat('c', 64) AND ("maxUses" IS NULL OR "uses" < "maxUses");
    SELECT count(*) INTO n FROM "ClaimCode" WHERE "codeHash" = repeat('c', 64) AND "uses" >= "maxUses";
    IF n <> 1 THEN RAISE EXCEPTION 'dau-an: one-use code not exhausted'; END IF;
END $$;
