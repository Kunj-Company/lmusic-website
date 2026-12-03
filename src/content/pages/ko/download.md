---
title: 안드로이드용 LMusic 다운로드
seoTitle: 안드로이드용 LMusic {{version}} 다운로드(APK)
description: Android 13 이상에서 쓰는 LMusic {{version}} APK를 내려받으세요. 계정이 필요 없는 무료 오픈 소스 음악 플레이어입니다. 설치 순서와 체크섬도 있습니다.
kicker: 버전 {{version}}
answer: LMusic의 현재 버전은 {{versionDate}}에 출시된 {{version}}입니다. {{minAndroid}} 이상 휴대전화에서 쓰는 {{apkMb}} MB 크기의 무료 APK입니다. 파일을 내려받아 열고 설치를 허용하세요. 업데이트는 기존 앱 위에 설치되어 데이터가 유지됩니다.
updated: 2026-12-03
---

## 어떻게 설치하나요?

1. 휴대전화에서 위의 **다운로드**를 누릅니다.
2. 내려받은 파일을 엽니다.
3. 처음에는 Android가 브라우저나 파일 관리자의 설치를 허용할지 묻습니다. 한 번 허용하세요.
4. **Install**을 누른 다음 **Open**을 누릅니다.

[설치 가이드](/guides/install-lmusic-apk/)에 단계별 설명과 설치에 실패했을 때의 해결 방법이 있습니다.

## 무엇이 필요한가요?

| 기기 | 요건 |
|---|---|
| 휴대전화 | {{minAndroid}} 이상, 64비트 ARM |
| 워치(선택 사항) | {{minWear}} 이상, 원형 또는 사각형 |
| 저장 공간 | 다운로드에 약 {{apkMb}} MB |
| 계정 | 필요 없음 |

## 파일이 진짜인지 어떻게 확인하나요?

파일의 SHA-256 체크섬을 아래 값과 비교하세요. 컴퓨터에서 `shasum -a 256 {{apkName}}`(macOS, Linux) 또는 `Get-FileHash {{apkName}}`(Windows PowerShell)을 실행하면 됩니다.

`{{sha256}}`

모든 릴리스는 같은 키로 서명됩니다. 새 APK가 업데이트로 설치되는 것도, 다른 사람이 서명한 파일을 Android가 거부하는 것도 그 때문입니다.

## 업데이트는 어떻게 하나요?

새 APK를 내려받아 열고 **Update**를 누르세요. 보관함, 재생목록, 청취 통계, 설정은 그대로 남습니다. LMusic은 일주일에 한 번 새 버전을 확인해 알려 줍니다. [변경 내역](/changelog/)에 릴리스별 변경 사항이 있고, [이전 버전]({{releasesUrl}})은 GitHub에 있습니다.

## 직접 빌드할 수 있나요?

네. [소스 코드]({{repo}})는 MIT 라이선스로 공개되어 있습니다. Android Studio에서 열어 `app` 구성을 실행하거나 `./gradlew :app:assembleDebug`를 실행하세요.
