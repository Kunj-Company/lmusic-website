---
title: LMusic과 PixelPlayer 비교
seoTitle: 'LMusic과 PixelPlayer 비교: 무엇이 다른가?'
description: 'LMusic과 PixelPlayer 비교: LMusic이 바탕이 된 오픈 소스 Android 플레이어에 무엇을 더했는지, 무엇이 그대로인지, 어느 쪽을 골라야 하는지 정리했습니다.'
kicker: 비교
answer: LMusic은 theovilardo와 기여자들이 만든 오픈 소스 Android 음악 플레이어 PixelPlayer를 바탕으로 하며, 마지막 MIT 라이선스 버전(2026년 5월 12일)에서 시작했습니다. LMusic은 PixelPlayer의 플레이어를 그대로 두고 자체 이퀄라이저, 자동 채우기가 있는 더 깊이 있는 태그 편집기, 평생 보관되는 청취 통계, Spaces, 독립형 Wear OS 앱, Yuyu 디자인을 더했습니다.
faqs:
  - q: LMusic은 PixelPlayer의 포크인가요?
    a: 네. LMusic은 theovilardo와 기여자들이 만든 PixelPlayer를 바탕으로 하며, MIT 라이선스로 공개된 마지막 버전(2026년 5월 12일 자)에서 시작했습니다. 그 뒤로는 따로 개발해 왔습니다.
  - q: LMusic과 PixelPlayer를 함께 설치할 수 있나요?
    a: 네. 패키지 이름이 다른 별개의 앱이므로 한 휴대전화에 둘 다 설치할 수 있습니다.
  - q: PixelPlayer에서 듣던 음악을 LMusic이 찾아 주나요?
    a: 네. LMusic은 휴대전화에 있는 같은 음악 파일을 스캔하므로 첫 스캔이 끝나면 바로 보관함이 나타나고, 파일에 저장된 태그도 그대로 이어집니다.
  - q: LMusic은 지금도 PixelPlayer의 업데이트를 받나요?
    a: 아니요. LMusic과 PixelPlayer는 독립적으로 개발되므로, 한쪽의 변경 사항이 다른 쪽에 나타나지 않습니다.
updated: 2026-12-03
---

## LMusic과 PixelPlayer는 무엇이 다른가요?

PixelPlayer 열은 LMusic이 출발한 버전을 설명합니다. PixelPlayer는 그 뒤로 독자적인 프로젝트로 계속 발전해 왔으니, 지금의 기능은 PixelPlayer의 페이지에서 확인하세요.

| 영역 | PixelPlayer(LMusic이 출발한 버전) | LMusic 1.5 |
|---|---|---|
| 디자인 | Material You, 배경화면에서 가져온 색상 | 밝은 테마와 어두운 테마의 잉크와 종이 느낌 Yuyu 디자인. Material You는 선택 사항 |
| 이퀄라이저 | 휴대전화의 시스템 이퀄라이저 사용 | 플레이어 안의 자체 이퀄라이저: 심플, 그래픽(10, 15, 31밴드), 파라메트릭, 출력별 프로필 |
| 태그 편집기 | 제목, 아티스트, 앨범, 장르, 트랙, 디스크, 가사 | 앨범 아티스트, 연도, 작곡가 추가. 모두 파일에 기록 |
| 태그 자동 채우기 | 없음 | 오프라인에서는 파일 이름과 폴더로, 요청하면 MusicBrainz에서 |
| 재생 횟수 계산 | 재생 횟수를 셈 | 30초 이상 들으면 1회 재생 |
| 청취 기록 | 2년까지만 보관 | 평생 보관. 기간 직접 지정, 건너뛰기 비율, 리캡 |
| Spaces | 없음 | 로파이 생성기, 집중 타이머, 소음, 수면 스페이스, 파티 대기열, 취향 매치 |
| 워치 앱 | 동반 앱 | 휴대전화 없이 동작: 자체 검색, 저장한 재생목록, 스트리밍, 재생 넘기기 |
| 백업 | 포함 | 더 넓은 범위, 선택형 주간 백업, 새 휴대전화에서 통계 연결 |
| 라이선스 | LMusic이 출발한 버전까지 MIT | MIT |

## 무엇이 그대로인가요?

플레이어의 핵심입니다. 끌어서 옮기는 재생 대기열, 셔플과 반복, 재생목록, 갭리스 재생, 취침 타이머, 폴더, 장르, 검색, 크로스페이드, 위젯, Chromecast, Android Auto입니다. LMusic은 이 중 여러 기능의 모양을 바꿨지만 동작 방식은 그대로 두었습니다.

## 어느 쪽을 써야 하나요?

이퀄라이저, 자동 채우기가 있는 태그 편집, 장기 통계, 워치 앱, 잉크와 종이 느낌의 디자인을 원한다면 **LMusic**을 고르세요. Material You 디자인이 더 좋거나 원래 프로젝트를 따라가고 싶다면 **PixelPlayer**를 고르세요. 둘 다 무료이고, 동시에 설치해 둘 수 있습니다.

## 라이선스가 왜 중요한가요?

LMusic은 MIT 라이선스로 공개되며, 이 라이선스는 누구나 코드를 사용하고, 고치고, 공유할 수 있게 합니다. LMusic은 MIT로 공개된 마지막 PixelPlayer 버전에서 시작했고, MIT가 요구하는 대로 원래의 저작권 고지를 LMusic의 라이선스 파일에 그대로 두었습니다.

[LMusic의 모든 기능](/features/), [LMusic 소개](/about/), [GitHub의 PixelPlayer](https://github.com/theovilardo/PixelPlayer)도 참고하세요.
