---
title: LMusic 소개
seoTitle: 'LMusic 소개: 누가, 왜 만드는가'
description: LMusic은 Abhiram NJ가 만들고 Kunj Company가 배포합니다. 왜 만들었는지, 무엇을 바탕으로 했는지, 어떤 원칙을 지키는지 소개합니다.
kicker: 소개
answer: LMusic은 Android와 Wear OS에서 쓰는 무료 오픈 소스 음악 플레이어입니다. {{author}}가 만들고 {{org}}가 배포합니다. 첫 버전은 {{firstReleaseDate}}에 나왔습니다. PixelPlayer를 바탕으로 하며 MIT 라이선스로 공개됩니다.
updated: 2026-12-03
---

## LMusic은 왜 만들었나요?

대부분의 음악 앱은 클라우드의 카탈로그에서 출발하고, 내가 가진 파일은 나중 문제로 취급합니다. LMusic은 반대쪽에서 출발합니다. 휴대전화에 있는 음악이 먼저이고, 계정이나 연결 없이 재생되며, 온라인 기능은 모두 내가 선택해서 켜는 것입니다.

그 주변에는 자기 음악 컬렉션을 가진 사람들이 늘 바라던 도구들이 있습니다. 어떤 휴대전화에서도 똑같이 동작하는 이퀄라이저, 파일을 제대로 고쳐 주는 태그 편집기, 버려지지 않는 통계, 휴대전화를 집에 두고 나와도 동작하는 워치 앱입니다.

## 누가 만드나요?

LMusic은 {{alias}}라는 이름으로 활동하는 [{{author}}]({{authorUrl}})가 디자인하고 개발하며, [{{org}}]({{orgUrl}})가 배포합니다. 기여자는 앱의 About 화면과 저장소에 이름이 올라갑니다.

## 무엇을 바탕으로 만들었나요?

- theovilardo와 기여자들이 만든 [PixelPlayer](https://github.com/theovilardo/PixelPlayer)의 마지막 MIT 라이선스 버전. [LMusic과 PixelPlayer 비교](/compare/lmusic-vs-pixelplayer/)를 참고하세요.
- 앱에는 Kotlin, Jetpack Compose, Media3.
- Yuyu 디자인 시스템, 그리고 Bricolage Grotesque와 Figtree 글꼴(SIL Open Font License).
- 태그 자동 채우기에는 MusicBrainz와 Cover Art Archive, 싱크 가사에는 LRCLIB.
- 선택 기능인 기기 내 분위기 태깅에는 YAMNet(Apache-2.0).

## 어떤 원칙을 지키나요?

- **오프라인 우선.** 내 곡을 재생하려고 온라인에 접속하는 일은 없습니다.
- **추적 없음.** 분석 도구도, 광고도, 계정도 없습니다.
- **내 파일은 내 것.** 태그는 파일에 기록되므로 어떤 플레이어에서든 쓸 수 있습니다.
- **업데이트해도 모두 유지.** 모든 릴리스는 이전 버전 위에 설치됩니다.
- **공개.** 코드, 이슈, 릴리스 기록이 모두 공개되어 있습니다.

## 어떻게 도울 수 있나요?

앱의 **Settings › About › Report a problem**에서 버그를 신고하거나 [GitHub]({{repo}})에서 이슈를 여세요. 코드 기여는 이슈, 브랜치, 풀 리퀘스트 순서로 진행합니다. 자세한 내용은 저장소의 기여 가이드에 있습니다.

## 어떻게 연락하나요?

가장 빠른 방법은 [GitHub 이슈]({{issuesUrl}})입니다. 언론 관련 자료는 [프레스 키트](/press/)를 참고하세요.

## 한눈에 보기

- 첫 릴리스: {{firstReleaseDate}}
- 현재 버전: {{version}}
- 라이선스: MIT
- 플랫폼: Android, Wear OS
