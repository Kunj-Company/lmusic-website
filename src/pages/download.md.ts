import type { APIRoute } from 'astro';
import { site, apkUrl, apkMegabytes, abs } from '@/data/site';
import { faqGroups } from '@/data/faq';
import { PAGE_DATES } from '@/lib/routes';
import { mdResponse, faqMd, footerMd } from '@/lib/markdown';

export const GET: APIRoute = () =>
  mdResponse([
    '# Download LMusic for Android',
    `> The current version of LMusic is ${site.version}, released on ${site.versionDate}. It is a free ${apkMegabytes} MB APK for phones running ${site.minAndroid} or newer.`,
    `- **File:** ${apkUrl}\n- **Version:** ${site.version}\n- **Released:** ${site.versionDate}\n- **Size:** ${apkMegabytes} MB\n- **Requires:** ${site.minAndroid} or newer, 64-bit ARM\n- **Price:** Free\n- **Licence:** MIT\n- **SHA-256:** \`${site.apkSha256}\``,
    '## How to install\n\n1. Download the APK on your phone.\n2. Open the downloaded file.\n3. Allow installs from your browser or file manager when Android asks (first time only).\n4. Tap Install, then Open.',
    `Full guide: ${abs('/guides/install-lmusic-apk/')}`,
    '## Updates\n\nDownload the newer APK and open it, then tap Update. Your library, playlists, listening stats and settings stay as they are.',
    '## Questions about installing',
    faqMd(faqGroups.find((g) => g.id === 'install')!.items),
    footerMd('/download/', PAGE_DATES.download),
  ].join('\n\n'));
