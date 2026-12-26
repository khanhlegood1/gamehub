# 143 · Áp dụng mẫu POAP vào Game9K — "dấu ấn đã tham dự", không NFT

**Câu hỏi gốc (26/12/2026):** tổ chức <https://github.com/poap-xyz> (POAP —
Proof of Attendance Protocol) áp dụng vào repo `gamehub-backlog` (Game9K) như
thế nào?

**Kết luận ngắn:** bê **pattern sản phẩm** của POAP (sự kiện → đủ điều kiện →
nhận một dấu ấn duy nhất → trưng trong bộ sưu tập), **không** bê blockchain.
POAP thật là NFT ERC-721 — đụng luật cứng A3 (xem mục 1). Phần pattern thì
Game9K đã có sẵn 80%: sự kiện theo mùa, huy hiệu suy ra từ dữ liệu, hộ chiếu
năm, QR/mã mời băm SHA-256. Việc cần làm thêm chỉ là một hàng "dấu ấn nhận
được bằng claim" cho các dịp không suy ra được từ bảng chơi (offline), cộng
màn hình QR claim ở quầy sự kiện.

**Prototype để duyệt hình trước khi viết code:**
[`docs/design/143-dau-an/index.html`](../design/143-dau-an/index.html) — 6 màn
bấm thử được: trang sự kiện (3 trạng thái), mục Dấu ấn trong hộ chiếu,
quét/nhập mã QR, màn hình quầy xoay mã, admin tạo đợt, hồ sơ công khai.

Tài liệu này là bản đồ + thiết kế. Chưa có code/migration nào đi kèm; khi chủ
dự án duyệt thì làm theo các bước ở mục 7.

**Quyết định chủ dự án (26/12/2026):** tên gọi chính thức là **«Dấu ấn 9K»**;
làm **màn 1–2 + 6 trước** (trang sự kiện, mục Dấu ấn trong hộ chiếu, hồ sơ
công khai) theo **giai đoạn 0 — không migration**, mọi dấu đều suy ra từ dữ
liệu sẵn có; QR offline (màn 3–5) để giai đoạn sau, và **mã quầy đổi mỗi
60 phút** cho hợp sự kiện thực tế. Giai đoạn 0 đã triển khai đúng quyết định
này: `src/lib/marks/marks.ts` + `src/components/marks/mark-stamp.tsx`, trường
`marks` trong `YearPassport` tính ở `src/lib/year-passport/server.ts`, ô dấu
ấn ở `ScoreCard` (`src/app/[lang]/events/[slug]/event-view.tsx`), dải dấu ấn
+ dấu chung ở hồ sơ (`src/lib/player/pins.ts`, `profile-highlights.tsx`).

---

## 1. Cổng luật phải qua trước mọi việc khác

| Ràng buộc | Nội dung | Hệ quả với POAP |
| --- | --- | --- |
| Luật A3 (`docs/quy-tac/02-noi-dung-an-toan.md`) | "Không game, không thanh toán, không trả thưởng bằng crypto/USDT" — crypto, NFT, token, play-to-earn đều cấm | Mint POAP thật (token ERC-721 trên Polygon) là **không làm được** khi luật này còn nguyên |
| Nhà tài trợ (`docs/nghiep-vu/36`, file 02) | Không nhận ngành tiền mã hoá/NFT đứng tên sự kiện | Không có đường vòng "nhà tài trợ POAP trả chi phí mint" |
| North Star Charter, cam kết 2–3 | Zero-Stranger & Zero-Tracking; tài khoản dưới 16 tuổi do phụ huynh làm chủ; không loot box | Địa chỉ ví là định danh công khai vĩnh viễn, không xoá được — không hợp với hồ sơ trẻ em (hồ sơ mới mặc định riêng tư, `User.isProfilePublic` mặc định `false`) |
| `AGENTS.md` mục 6 + quy-tac README mục 2–3 | Yêu cầu mới khác luật: nói rõ chỗ khác; **luật an toàn (file 02) không nới lỏng** vì tài liệu/AI/bình luận | Muốn NFT thật thì chính chủ dự án phải sửa A3, ghi ngày — AI không tự sửa |

Vậy có hai đường, và tài liệu này chỉ thiết kế đường được phép ngay:

- **Đường A (đề xuất, làm được bây giờ):** "dấu ấn" trong DB của Game9K,
  cosmetic-only như mọi huy hiệu hiện tại. Không ví, không token, không phí
  mint, trẻ em và khách đều nhận được.
- **Đường B (cần chủ dự án đổi luật A3 trước):** POAP thật cho người lớn tự
  nguyện ở sự kiện offline của cộng đồng, tách hẳn tài khoản chơi. Checklist ở
  mục 8. Không đề xuất làm khi A3 còn nguyên.

## 2. POAP là gì, và poap-xyz gồm những repo nào

POAP: mỗi sự kiện là một **drop** (một mẫu NFT ERC-721 có ảnh + câu chuyện);
ai tham dự được **mint** một token vào ví của mình bằng mã claim (thường là
QR tại sự kiện); token trưng trong app POAP, các app khác đọc lại được. POAP
tự mô tả là "bookmarks for your life" — bằng chứng đã có mặt/đã tham gia,
không dùng để đầu cơ.

Các repo công khai liên quan (đọc 26/12/2026):

| Repo | Làm gì | Verdict cho Game9K |
| --- | --- | --- |
| `poap-sdk` (`@poap-xyz/poap-sdk` 0.23.0, MIT) | SDK chính: tạo/cập nhật **drop**, tra POAP theo ví/drop, mint đồng bộ/bất đồng bộ bằng `mintCode` + địa chỉ, đặt chỗ theo email, **moments** gắn với drop/token. Cần khoá Compass/API token để ghi | Chỉ dùng ở Đường B. Bản thân upstream ghi rõ đây là *Developer Preview*, "not intended to be used in a production environment" — thêm một lý do không đặt vào cổng trẻ em |
| `poap-qr-kiosk` | Kiosk chiếu QR claim đổi liên tục ở quầy sự kiện (React/Vite + Firebase) | **Pattern dùng được**: màn hình admin chiếu QR/mã xoay vòng. Code thì không bê (stack Firebase/Vue lệch Next.js/Prisma) |
| `poap-gallery` | Explorer đăng ký trưng token theo sự kiện/ví | Pattern gallery đã có ở hộ chiếu năm (mục 4) |
| `poap-family` | Tìm POAP chung giữa hai người sưu tầm | Áp được **trong nhóm bạn** (mục 6, giai đoạn 3) |
| `poap-vote-v2` | Bỏ phiếu chỉ cho ví giữ POAP của drop (chống sybil, 1 ví 1 phiếu) | Tư tưởng "chứng minh đã tham dự mới được góp ý/bầu" áp được vào Jam (`JamVote` đã có, 1 player 1 phiếu từ DB) — **không** gắn ví |
| `poap-snake-game` | Chơi một game nhỏ để chống farm claim tự động | Bài học chống-farm: claim phải đòi hành động server kiểm chứng được (đã có tiền lệ, mục 5) |
| `poap-subgraph`, `poap-envio-indexer` | Index dữ liệu on-chain | Không cần: Game9K đã có Postgres; dấu ấn nội bộ truy vấn trực tiếp |
| `confirm-with-ethereum`, `sane-data` | Đăng nhập/ký bằng Ethereum, validate địa chỉ EVM | Chỉ Đường B mới cần |
| `poap-website`, `snapshot` (fork), `uNFT-Wallet`, `PoapArtBot`, `mongodb-to-postgresql` | Website, governance client, ví xem NFT chung, bot vẽ, tiện ích migrate | Không liên quan; DB của Game9K vốn đã là PostgreSQL + Prisma |

Lưu ý trùng tên: POAP **Moments** (ảnh/video gắn token) khác **Khoảnh khắc
Game9K** (`GroupMoment`, `src/lib/moments/server.ts`) — khi làm dấu ấn không
đặt tên Moments để tránh nhầm hai tính năng.

## 3. Bản đồ khái niệm: POAP ↔ Game9K hiện tại

| Khái niệm POAP | Game9K đã có | File/code |
| --- | --- | --- |
| Drop (sự kiện phát dấu ấn, có hạn số lượng/ngày) | Sự kiện theo mùa: ngày bắt đầu–kết thúc, `badgeDays` = số ngày thử thách cần hoàn thành để nhận huy hiệu | `src/lib/events/seasonal.ts` (`CHRISTMAS_2026`, `TET_2027`, `badgeDays: 10`) |
| Điều kiện nhận (đã tham dự) | `PlayerDay.challengeDoneAt`, XP ledger, `PlayEvent` vòng đã chơi không bị gắn cờ | `src/lib/events/server.ts` (`eventView`), `src/lib/moments/server.ts` (`recentScore`) |
| Mint đúng một lần cho một người | `XpLedgerEntry.idempotencyKey @unique` — bấm trùng/retry là no-op | `prisma/schema.prisma` (`XpLedgerEntry`, `GamificationProfile`) |
| Token trong ví người dùng | Huy hiệu **suy ra** mỗi lần đọc (không lưu token): `computeDataBadges` đếm lại từ stats; hộ chiếu local tính lại từ `PlanProgress` | `src/lib/player/badges.ts`, `src/lib/passport.ts` |
| "Tôi đã ở đó" (proof-of-presence) | Huy hiệu `astroThere`: mở cảnh thiên văn đúng ±10 phút là tính | `badges.ts` (`astroMoments`), `store.ts` |
| Gallery trưng bộ sưu tập | Hộ chiếu năm `/me/passport/[year]`: hiển thị theo luật ai được xem (trẻ em: chỉ nhóm gia đình; link công khai chỉ người lớn tự tạo) | `src/lib/year-passport/server.ts`, `window.ts` |
| Claim code / QR kiosk | Mã mời gia đình: chỉ lưu SHA-256, hết hạn 24h, dùng một lần; renderer QR sẵn trong cây | `FamilyInvite.codeHash` (schema), `src/components/qr-code.tsx`, `jsqr` + `qrcode-generator` trong `package.json` |
| Chống farm | Server không tin dwell client gửi; bỏ cuộc phải có `THINKING_GAME_PLAYED` cùng phiên ≥2 phút | `src/lib/gamification/rules.ts` (`ABANDON_MIN_DWELL_*`) |
| Auth | Google/Discord/Steam/Zalo/credentials + passkey; **không có trường địa chỉ ví nào** | `src/lib/auth/authConfig.ts` |

Nói cách khác: POAP giải quyết bài toán "chứng minh mình đã tham dự, trưng
được, verify bởi bên thứ ba". Game9K không cần bên thứ ba — server chính là
nguồn sự thật (ledger append-only), và "ví" là hồ sơ/hộ chiếu của người chơi.
Phần Game9K còn thiếu thật là **claim bằng mã/QR cho dịp offline** (lớp học,
CLB, quầy sự kiện, buổi gặp studio): những dịp đó không có hàng nào trong
`PlayerDay` để suy ra huy hiệu.

## 4. Thiết kế Đường A — Dấu ấn tham dự Game9K

Tên gọi hiển thị đề xuất: **"Dấu ấn"** (tránh chữ token/NFT/crypto ở mọi nơi
theo luật A3). Ba thật thể lõi, map 1-1 với drop/mint/gallery của POAP:

1. **Drop nội bộ** — một đợt phát dấu ấn: slug, tên/mô tả (translation key),
   ảnh, ngày mở–đóng, trần số lượng (nếu muốn scarcity kiểu POAP; mặc định
   không trần), điều kiện nhận.
2. **Điều kiện nhận** — một trong ba loại, server tự kiểm, client không tự khai:
   - `SEASONAL`: đủ `badgeDays` của sự kiện theo mùa (đọc `PlayerDay` như
     `eventView` đang làm);
   - `OFFLINE_QR`: nhập/quét mã claim hợp lệ (mục 5);
   - `JAM`/`ASTRO`…: mở rộng sau bằng cùng cơ chế — thêm loại điều kiện là
     thêm một nhánh kiểm tra ở server, không đổi schema mint.
3. **Dấu ấn đã nhận** — một hàng append-only, khoá một người một drop:

```prisma
model ClaimDrop {
  slug       String   @id @db.VarChar(64)        // vd "tet-2027", "offline-clb-2601"
  startsAt   DateTime @db.Timestamptz
  endsAt     DateTime @db.Timestamptz
  maxClaims  Int?                                 // null = không trần (như badge hiện tại)
  active     Boolean  @default(true)
  createdAt  DateTime @default(now()) @db.Timestamptz
}

model AttendanceMark {
  id             String   @id @default(dbgenerated("uuid_generate_v4()")) @db.Uuid
  playerId       String   @db.Uuid
  dropSlug       String   @db.VarChar(64)
  source         String   @db.VarChar(20)         // SEASONAL | OFFLINE_QR
  idempotencyKey String   @unique @db.VarChar(200) // "mark:<dropSlug>:<playerId>"
  createdAt      DateTime @default(now()) @db.Timestamptz

  @@unique([playerId, dropSlug])
}

model ClaimCode {
  id        String    @id @default(dbgenerated("uuid_generate_v4()")) @db.Uuid
  dropSlug  String    @db.VarChar(64)
  codeHash  String    @unique @db.VarChar(64)     // chỉ lưu SHA-256, như FamilyInvite
  expiresAt DateTime  @db.Timestamptz
  usedAt    DateTime?
  usedById  String?   @db.Uuid
  maxUses   Int       @default(1)
  createdAt DateTime  @default(now()) @db.Timestamptz
}
```

Điểm giống POAP có chủ đích: `@@unique([playerId, dropSlug])` chính là bản
nội bộ của "mỗi ví giữ tối đa một token mỗi drop"; `idempotencyKey` bê nguyên
triết lý `XpLedgerEntry` đang chạy. Điểm khác POAP có chủ đích: không có địa
chỉ ví, không chuyển nhượng, không bán — dấu ấn cosmetic-only như mọi huy
hiệu (`badges.ts` ghi rõ: "no badge gives XP or an advantage"), không cộng XP
tránh tạo đường farm mới ngoài `EVENT_RULES`.

Hiển thị: thêm mục "Dấu ấn" vào hộ chiếu năm và hồ sơ, dùng lại luật xem sẵn
có — chủ hộ chiếu luôn thấy; người khác chỉ thấy khi hồ sơ công khai
(`isProfilePublic`), dưới 18 chỉ trong nhóm gia đình, link chia sẻ công khai
vẫn chỉ người lớn đã khai năm sinh tạo được (`year-passport/server.ts`). Như
vậy gallery kiểu POAP không mở thêm bề mặt lộ dữ liệu trẻ em nào mới.

## 5. Luồng claim (kể cả QR kiosk kiểu POAP)

**Online (điều kiện SEASONAL):** người chơi bấm "Nhận dấu ấn" ở trang sự kiện
→ `POST /api/marks/claim { dropSlug }` → server kiểm: đã đăng nhập, drop đang
mở, đủ ngày `challengeDoneAt` trong cửa sổ sự kiện → ghi hàng
`AttendanceMark` (trùng thì giữ nguyên hàng cũ, trả về trạng thái hiện tại) →
UI hiện dấu ấn trong hộ chiếu. Bấm mười lần vẫn một dấu ấn.

**Offline (điều kiện OFFLINE_QR, pattern `poap-qr-kiosk`):**

1. Admin mở trang quầy sự kiện: tạo mã claim cho drop, chiếu QR bằng
   `src/components/qr-code.tsx` hiện có (mã thô chỉ hiện trên màn hình quầy,
   DB chỉ có SHA-256 — đúng mẫu `FamilyInvite.codeHash`). Mã xoay vòng: chủ
   dự án chốt **mỗi 60 phút** (26/12/2026, hợp sự kiện thực tế — một buổi
   sinh hoạt vừa một mã, giảm cảnh mã đổi giữa lúc người chơi xếp hàng); tham dự viên
   quét bằng camera (`jsqr` đã có trong dependencies) hoặc gõ mã.
2. `POST /api/marks/claim { dropSlug, code }` → server băm mã, đối chiếu
   `codeHash`, kiểm hạn + số lượt còn lại + drop đang mở → ghi dấu ấn.
3. Chống farm (bài học `poap-snake-game` + `ABANDON_MIN_DWELL`): mã phải lấy
   tại chỗ mới có; một tài khoản một dấu ấn mỗi drop; rate-limit theo tài
   khoản/IP ở route; mã dùng hết bị vô hiệu hoá ngay trong giao dịch
   (`usedAt`/`maxUses` trừ có điều kiện trong một transaction, không đọc-rồi-ghi
   hai bước).

**Việc không làm:** không cho client tự khai "tôi đã hoàn thành ngày X" (chỉ
tin `PlayerDay`), không cho đổi/tặng dấu ấn, không bảng xếp hạng theo số dấu
ấn (North Star: không so sánh công khai; bảng bạn bè trong nhóm như sự kiện
theo mùa hiện tại là đủ).

## 6. Phần nào của POAP áp dụng ở mức pattern nữa

- **`poap-gallery` → hộ chiếu năm:** không cần trang explorer công khai; mục
  Dấu ấn nằm trong `/me/passport/[year]` và hồ sơ (theo luật xem ở mục 4).
- **`poap-family` → "dấu ấn chung" trong nhóm:** hai người cùng nhóm thấy
  điểm chung là những drop cả hai đã nhận — chỉ trong phạm vi nhóm bạn/gia
  đình hiện có, không danh bạ người lạ (Zero-Stranger).
- **`poap-vote-v2` → cổng "đã tham dự mới bầu":** Jam đã có `JamVote`/`JamJudge`
  với một player một phiếu ở DB — giữ nguyên, chỉ thêm (nếu cần) điều kiện
  "phải có dấu ấn drop của đợt jam" bằng cách kiểm `AttendanceMark`. Không
  gắn ví, không gắn token.
- **POAP Moments → thẻ chia sẻ:** gắn một `GroupMoment` sẵn có vào lúc nhận
  dấu ấn nếu người chơi tự chọn ("gửi khoảnh khắc này vào nhóm") — dùng lại
  `src/lib/moments/server.ts`, không thêm loại nội dung mới.

## 7. Lộ trình làm Đường A (theo quy trình DB của repo)

1. **Giai đoạn 0 — không migration (đã làm 26/12/2026 theo chủ dự án duyệt):**
   dấu ấn suy ra gồm các đợt theo mùa (`christmas2026`, `tet2027`) và
   `astroThere`; hiển thị ở trang sự kiện, trang Dấu ấn trong hộ chiếu năm
   (trang 4/6 của cuốn sách) và dải dấu ấn trên hồ sơ công khai kèm dấu chung
   với người xem đã đăng nhập. Tên gọi: **Dấu ấn 9K**. Chưa lưu
   `AttendanceMark`, không rủi ro dữ liệu. Jam/chương-season sẽ là dấu tiếp
   theo khi nối số liệu năm của chúng vào hộ chiếu.
2. **Giai đoạn 1 — dấu ấn lưu DB + QR offline (đã làm 26/12/2026):** một
   migration duy nhất `20261226160000_dau_an_9k_qr` cho
   `ClaimDrop`/`AttendanceMark`/`ClaimCode`, kèm RLS bật + revoke anon như các
   migration khác; test PGlite `tools/db-test/dau-an-9k.test.sql` (một người
   một dấu/mỗi đợt ở cả hai khoá, hash mã sai định dạng bị chặn, trần
   `maxUses` nguyên tử) chạy trong `npm run test:db`. Logic thuần của mã nằm ở
   `src/lib/marks/code.ts` (hash `sha256("<slug>:<6 số>")`, cửa sổ 60 phút theo
   giờ UTC, chuẩn hoá đầu vào), phần đọc/ghi ở `src/lib/marks/server.ts`: đợt
   được khoá dòng trong transaction khi nhận dấu nên kiểm tra trần và tiêu tốn
   mã không đua nhau; nhận lại cùng đợt trả "đã có" thay vì lỗi. API người
   chơi `POST/GET /api/marks/claim` (chỉ tài khoản đã đăng nhập) và API admin
   `/api/admin/marks/drops` (+`/code` cấp mã cho màn hình quầy, chỉ trả mã thô
   một lần, `no-store`). Giao diện: `/admin/marks` (tạo đợt, bật/tắt, màn hình
   quầy chiếu QR bằng `qr-code.tsx` và mã 6 số đếm ngược tới giờ đổi) và
   `/me/marks/claim` (quét QR bằng `jsqr`, nhập tay khi không có camera, trạng
   thái đã nhận/đã có sẵn). Dấu lưu DB hoà vào trang Dấu ấn trong hộ chiếu và
   dải dấu ấn hồ sơ như các dấu suy ra. Chữ i18n đủ 12 ngôn ngữ
   (`marks.claim*`/`code_*`…). Migration đã áp lên Supabase thật 26/12/2026
   (sau PR #488): cả ba bảng kèm RLS bật, không quyền cho `anon`/`authenticated`,
   ghi vào cả lịch sử migration của Supabase lẫn `_prisma_migrations` với đúng
   checksum của file.
3. **Giai đoạn 2 — xã hội trong nhóm:** dấu ấn chung giữa hai thành viên cùng
   nhóm; gắn `GroupMoment` lúc nhận. Chỉ khi giai đoạn 1 ổn định.

Mỗi giai đoạn độc lập, tắt được bằng `ClaimDrop.active` mà không đụng dữ liệu
người chơi đã nhận.

## 8. Đường B — nếu chủ dự án muốn POAP thật (chưa làm, cần đổi luật trước)

Thứ tự bắt buộc, không đi tắt:

1. Chủ dự án sửa luật A3 trong `docs/quy-tac/02-noi-dung-an-toan.md`, ghi
   ngày và phạm vi hẹp (vd "chỉ người lớn, chỉ sự kiện offline của cộng đồng,
   không gắn với tài khoản chơi/trẻ em, không phần thưởng trong game").
2. Tách bạch: POAP mint ra **ví riêng của người lớn** (email đặt chỗ kiểu
   `EmailReservation` của SDK hoặc QR kiosk), Game9K không lưu địa chỉ ví vào
   schema người chơi, không cấp XP/đặc quyền theo việc giữ token — nếu cấp
   thì thành trả thưởng bằng token, quay lại vi phạm A3/A5.
3. Xin khoá API POAP (Compass/authorization token) để tạo drop và mint qua
   `@poap-xyz/poap-sdk`; chấp nhận trạng thái Developer Preview của upstream
   (API có thể đổi bất cứ lúc nào) và luồng mint bất đồng bộ
   (`IN_PROCESS → indexed`) bằng hàng chờ trạng thái như cách SDK xử lý.
4. Đánh giá pháp lý riêng trước khi mở: token công khai vĩnh viễn vs quyền
   xoá dữ liệu cá nhân (Luật 91/2025, NĐ 356/2025) — cố ý không giải quyết ở
   tài liệu này.

Khuyến nghị: giữ Đường B đóng cho tới khi Game9K có mốc cộng đồng offline đủ
lớn cho người lớn; giá trị người chơi nhận thêm gần như bằng 0 so với Đường A,
trong khi chi phí tuân thủ và rủi ro luật cao hơn hẳn.

## 9. Việc không làm

- Không thêm trường địa chỉ ví vào `User`, không provider đăng nhập bằng ví
  (`siwe`/MetaMask…) vào `authConfig.ts`.
- Không thêm dependency `@poap-xyz/poap-sdk` khi A3 còn nguyên.
- Không bê code React/Vite/Firebase của `poap-gallery`/`poap-qr-kiosk`,
  không fork `snapshot`/`poap-website`.
- Không gọi dấu ấn là token/NFT/coin ở bất kỳ copy nào; không cơ chế may rủi
  khi phát (mã QR phát cho mọi người đủ điều kiện tại chỗ, không "trúng phát
  hành" kiểu POAP drop giới hạn — nếu đặt `maxClaims` thì phải ghi rõ lý do
  vận hành, không tạo khan hiếm để đầu cơ).
