// Tells IndexNow search engines (Bing, Yandex, Seznam, Naver and others) which pages exist or changed.
// Run after a production deploy: `npm run indexnow`. It reads the URL list from the live site.
const SITE = 'https://lmusic.kunj.company';
const KEY = 'b7f2c9d41e8a4c0f9a3d6e5b1c7f8a20';

const res = await fetch(`${SITE}/urls.txt`);
if (!res.ok) {
  console.error(`Could not read ${SITE}/urls.txt (${res.status}). Is the site deployed?`);
  process.exit(1);
}
const urlList = (await res.text()).split('\n').filter(Boolean);
const keyCheck = await fetch(`${SITE}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error('The IndexNow key file is not reachable on the live site.');
  process.exit(1);
}
const submit = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow answered ${submit.status} ${submit.statusText} for ${urlList.length} URLs.`);
if (!submit.ok && submit.status !== 202) process.exit(1);
