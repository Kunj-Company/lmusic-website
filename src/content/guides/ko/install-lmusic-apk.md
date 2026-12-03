---
title: 안드로이드에 LMusic 설치하는 방법
description: Android 13 이상 휴대전화에 LMusic을 2분 정도면 설치합니다. APK를 내려받고, 설치를 한 번 허용하고, 열면 됩니다. 업데이트해도 데이터는 유지됩니다.
answer: LMusic을 설치하려면 Android 휴대전화에서 APK 파일을 내려받아 열고, Android가 물으면 브라우저나 파일 관리자의 앱 설치를 허용한 다음 Install을 누르세요. 2분 정도 걸리며 Android 13 이상이 필요합니다. 이후 버전은 업데이트로 설치되어 보관함, 재생목록, 통계가 그대로 남습니다.
time: PT2M
minutes: 2
needs:
  - Android 13 이상 휴대전화
  - 약 80 MB의 여유 공간
steps:
  - name: APK 내려받기
    text: 휴대전화에서 LMusic 다운로드 페이지를 열고 APK 다운로드를 누릅니다. 파일 이름은 LMusic-<version>.apk이고 크기는 약 80 MB입니다.
  - name: 파일 열기
    text: 다운로드 알림을 누르거나, 파일 앱의 다운로드 폴더에서 파일을 엽니다.
  - name: 설치를 한 번 허용하기
    text: '처음에는 Android가 브라우저나 파일 관리자에 앱 설치 권한이 없다고 알려 줍니다. 설정을 누르고 "이 출처 허용"을 켠 다음 뒤로 돌아갑니다.'
  - name: 설치하고 열기
    text: Install을 누른 다음 Open을 누릅니다. Play Protect가 앱을 검사할지 물으면 검사하게 해도 됩니다.
  - name: 음악 접근 허용하기
    text: LMusic이 오디오 파일을 읽을 권한을 요청합니다. 허용한 다음 Settings › Library › Music folders에서 어느 폴더를 음악으로 볼지 고르세요.
faqs:
  - q: LMusic이 Google Play 스토어에 있나요?
    a: 아니요. LMusic은 GitHub 릴리스 페이지에서 APK 파일로 배포합니다. APK를 직접 설치하는 것을 사이드로딩이라고 하며, Android의 기본 기능입니다.
  - q: APK를 설치해도 안전한가요?
    a: APK는 공개된 소스 코드로 빌드하며, 모든 릴리스는 같은 키로 서명됩니다. 업데이트가 기존 앱 위에 설치되는 것도 그 때문입니다. 설치하기 전에 파일의 SHA-256 체크섬을 다운로드 페이지에 있는 값과 비교해 볼 수 있습니다.
  - q: LMusic은 어떻게 업데이트하나요?
    a: 새 APK를 내려받아 열고 Update를 누르세요. LMusic도 일주일에 한 번 새 버전을 확인해 알려 줍니다. 이 확인은 Settings › About에서 끌 수 있습니다.
  - q: Android가 왜 알 수 없는 앱 설치를 경고하나요?
    a: Android는 앱 스토어 밖에서 설치하는 모든 앱에 그 경고를 띄웁니다. 설치를 실행하는 앱(브라우저나 파일 관리자)을 믿는지 묻는 것이며, 한 번만 허용하면 됩니다.
related: [offline-music-player, backup]
published: 2026-12-03
updated: 2026-12-03
---

## 시작하기 전에

**Settings › About phone**(설정 › 휴대전화 정보)에서 Android 버전을 확인하세요. LMusic은 Android 13 이상이 필요합니다. APK는 64비트 ARM 휴대전화용으로 빌드되며, 요즘 Android 휴대전화는 거의 모두 여기에 해당합니다.

## 설치한 뒤에

LMusic이 허용한 폴더를 스캔해 보관함을 만듭니다. 보관함이 크면 처음에는 1분쯤 걸립니다. 음악이 빠져 있으면 **Settings › Library › Music folders**에서 그 폴더를 추가하세요.

## 워치 앱은 어떤가요?

LMusic에는 Wear OS 워치용 앱도 있습니다. 어떤 기능이 있는지는 [워치 페이지](/features/wear-os/)에서 확인하세요.

## 설치에 실패하면

- **"App not installed"(앱이 설치되지 않음)**: 다른 키로 서명된 빌드가 설치되어 있을 수 있습니다. Settings › Data에서 백업하고, 기존 앱을 삭제한 다음, 다시 설치해서 복원하세요.
- **"There was a problem parsing the package"(패키지 파싱 중 문제 발생)**: 다운로드가 중간에 끊겼거나 휴대전화가 Android 12 이하입니다. 파일을 다시 내려받고 Android 버전을 확인하세요.
