-- 0043 — 홈 다이어리에 방문자가 적은 꿈. 밖으로는 표제어(topic)와 개수만 나간다.
-- 이메일·전화번호는 저장 전에 지운다. IP·기기 정보는 저장하지 않는다.
CREATE TABLE IF NOT EXISTS dreams (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  day TEXT NOT NULL,
  lang TEXT NOT NULL,
  topic TEXT NOT NULL,
  text TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_dreams_topic ON dreams (topic);
