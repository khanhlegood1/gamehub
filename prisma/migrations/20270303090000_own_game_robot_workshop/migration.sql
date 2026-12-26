-- Xưởng Lắp Robot (g9k-robot-workshop, public/g/robot-workshop/index.html), game Game9K tự làm, docs/nghiep-vu/142.
INSERT INTO "GameCuration" ("gameSlug", "shelf", "ageRating", "primarySkill", "secondarySkill", "scoreOrder", "hasResultSdk")
VALUES ('g9k-robot-workshop', 'SHELF', 'ALL', 'MEMORY', 'CREATIVITY', 'DESC', true)
ON CONFLICT ("gameSlug") DO NOTHING;
