import fs from 'node:fs';
fs.rmSync('www', {recursive: true, force: true});
fs.mkdirSync('www/dist', {recursive: true});
for (const item of ['index.html', 'manifest.webmanifest', 'favicon.png', 'icon.png', 'icon_full.png', 'icon_maskable.png', 'css', 'font', 'assets', 'lib', 'icons', 'content', 'dist/bundle.js']) {
	if (fs.existsSync(item)) fs.cpSync(item, 'www/' + item, {recursive: true});
}
