# 2027 버킷리스트 소원

한 파일에 소원 하나. 페이지는 `/bucket-2027`.

## 파일 형식

```md
---
title: 짧은 제목
icon: 💻
category: tech
slot: 0
dummy: true
---

# 제목

본문 마크다운.
```

- `category`: `tech` | `travel` | `health` | `growth`
- `slot`: 그 카테고리 별자리에서 소원이 앉는 별 번호 (0부터)
- `dummy: true`: 테스트용 더미

실제 별자리와 별 좌표는 `lib/bucket2027Constellations.ts`에 있다. 적경·적위를 하늘 좌표로 투영한다.
- `tech` → 오리온. 세 별이 나란한 허리띠처럼, 기술을 쌓아 한 줄로 맞추는 일에 맞다.
- `growth` → 거문고. 리라는 배움과 예술의 악기이고, 직녀성 베가가 그 꼭대기에 있다.
- `travel` → 페가수스. 날개 달린 말이 먼 길을 가는 여행의 모습이고, 큰 사각형이 한눈에 들어온다.
- `health` → 뱀주인. 의술의 신 아스클레피오스로 전해지는 별자리라 건강과 맞다.

소원 파일에는 카테고리와 슬롯만 적으면 된다.

## 더미 삭제

파일 이름이 `dummy-`로 시작하고 frontmatter에 `dummy: true`가 있다.

```bash
rm content/bucket-2027/dummy-*.md
```

그다음 같은 폴더에 실제 소원 `.md`를 추가하면 된다.

## UI에서 고치기

모달의 **고치기**는 본문 마크다운만 저장한다. 제목·아이콘·카테고리·슬롯은 파일 frontmatter를 직접 고친다. 저장은 `next dev`처럼 authoring이 켜진 로컬에서 `content/bucket-2027/*.md`에 쓴다.
