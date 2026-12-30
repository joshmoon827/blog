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
- `slot`: 그 카테고리 별자리의 꼭짓점 번호 (0부터)
- `dummy: true`: 테스트용 더미

별자리 좌표와 연결선은 `lib/bucket2027Constellations.ts`에 있다. 소원 파일에는 카테고리와 슬롯만 적으면 된다.

## 더미 삭제

파일 이름이 `dummy-`로 시작하고 frontmatter에 `dummy: true`가 있다.

```bash
rm content/bucket-2027/dummy-*.md
```

그다음 같은 폴더에 실제 소원 `.md`를 추가하면 된다.

## UI에서 고치기

모달의 **고치기**는 본문 마크다운만 저장한다. 제목·아이콘·카테고리·슬롯은 파일 frontmatter를 직접 고친다. 저장은 `next dev`처럼 authoring이 켜진 로컬에서 `content/bucket-2027/*.md`에 쓴다.
