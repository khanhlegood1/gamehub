-- Dấu ấn 9K giai đoạn 1 — nhận dấu ấn offline bằng mã QR ở quầy
-- (docs/nghiep-vu/143-dau-an-theo-mau-poap.md, chủ dự án duyệt 26/12/2026:
-- giai đoạn 0 suy ra từ dữ liệu đã lên main ở PR #487; giai đoạn này thêm phần
-- không suy ra được: sự kiện offline thật).
--
-- 1. "ClaimDrop": một đợt phát dấu ấn do admin tạo (tên, biểu tượng, cửa sổ giờ,
--    trần số lượng tuỳ chọn). slug là khoá tự đặt, chữ thường/số/gạch ngang.
-- 2. "ClaimCode": mã 6 số xoay vòng mỗi 60 phút ở màn hình quầy. Chỉ lưu SHA-256
--    của "<slug>:<mã>" như FamilyInvite — mã thô không bao giờ vào DB hay log.
--    maxUses để trống = mã dùng chung trong cửa sổ giờ cho mọi người chơi khác
--    nhau (chống nhận trùng là AttendanceMark duy nhất, không phải mã dùng một lần).
-- 3. "AttendanceMark": một hàng duy nhất cho mỗi người chơi mỗi đợt (unique kép
--    + idempotencyKey như XpLedgerEntry). Dựng chỉ qua máy chủ.
--
-- Đọc và ghi chỉ qua máy chủ: RLS bật, không policy, không cấp quyền cho anon, authenticated.
-- Cosmetic-only theo luật A3: không token, không ví, không quy đổi, không cộng XP.

CREATE TABLE "ClaimDrop" (
    "slug"        VARCHAR(64)  NOT NULL,
    "title"       VARCHAR(200) NOT NULL,
    "emoji"       VARCHAR(8)   NOT NULL DEFAULT '✦',
    "startsAt"    TIMESTAMPTZ  NOT NULL,
    "endsAt"      TIMESTAMPTZ  NOT NULL,
    "maxClaims"   INTEGER,
    "active"      BOOLEAN      NOT NULL DEFAULT true,
    "createdById" UUID,
    "createdAt"   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    "updatedAt"   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT "ClaimDrop_pkey" PRIMARY KEY ("slug"),
    CONSTRAINT "ClaimDrop_slug_check" CHECK ("slug" ~ '^[a-z0-9][a-z0-9-]*$'),
    CONSTRAINT "ClaimDrop_title_check" CHECK (char_length(btrim("title")) BETWEEN 1 AND 200),
    CONSTRAINT "ClaimDrop_window_check" CHECK ("endsAt" > "startsAt"),
    CONSTRAINT "ClaimDrop_maxClaims_check" CHECK ("maxClaims" IS NULL OR "maxClaims" > 0)
);
CREATE INDEX "idx_claim_drop_window" ON "ClaimDrop" ("startsAt", "endsAt");

CREATE TABLE "AttendanceMark" (
    "id"             UUID        NOT NULL DEFAULT gen_random_uuid(),
    "playerId"       UUID        NOT NULL,
    "dropSlug"       VARCHAR(64) NOT NULL,
    "source"         VARCHAR(20) NOT NULL DEFAULT 'OFFLINE_QR',
    "idempotencyKey" VARCHAR(200) NOT NULL,
    "createdAt"      TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT "AttendanceMark_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "AttendanceMark_dropSlug_fkey" FOREIGN KEY ("dropSlug") REFERENCES "ClaimDrop" ("slug") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "AttendanceMark_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "Player" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "AttendanceMark_source_check" CHECK ("source" IN ('OFFLINE_QR'))
);
CREATE UNIQUE INDEX "AttendanceMark_idempotencyKey_key" ON "AttendanceMark" ("idempotencyKey");
CREATE UNIQUE INDEX "AttendanceMark_playerId_dropSlug_key" ON "AttendanceMark" ("playerId", "dropSlug");
CREATE INDEX "idx_attendance_mark_drop_created" ON "AttendanceMark" ("dropSlug", "createdAt");

CREATE TABLE "ClaimCode" (
    "id"        UUID        NOT NULL DEFAULT gen_random_uuid(),
    "dropSlug"  VARCHAR(64) NOT NULL,
    "codeHash"  VARCHAR(64) NOT NULL,
    "expiresAt" TIMESTAMPTZ NOT NULL,
    "maxUses"   INTEGER,
    "uses"      INTEGER     NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT "ClaimCode_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "ClaimCode_dropSlug_fkey" FOREIGN KEY ("dropSlug") REFERENCES "ClaimDrop" ("slug") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ClaimCode_hash_check" CHECK ("codeHash" ~ '^[0-9a-f]{64}$'),
    CONSTRAINT "ClaimCode_uses_check" CHECK ("uses" >= 0 AND ("maxUses" IS NULL OR "maxUses" > 0))
);
CREATE UNIQUE INDEX "ClaimCode_codeHash_key" ON "ClaimCode" ("codeHash");
CREATE INDEX "idx_claim_code_drop_expires" ON "ClaimCode" ("dropSlug", "expiresAt");

ALTER TABLE "ClaimDrop" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "AttendanceMark" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ClaimCode" ENABLE ROW LEVEL SECURITY;
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
        EXECUTE 'REVOKE ALL ON "ClaimDrop", "AttendanceMark", "ClaimCode" FROM anon, authenticated';
    END IF;
END $$;
