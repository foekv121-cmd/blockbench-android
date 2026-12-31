// Added 2026-12-31 for the unofficial Android build (GPL-3.0-or-later).
// Android WebViews ignore browser downloads, so write files through Capacitor instead.
import fileSaver from 'file-saver'

const toBase64 = (blob: Blob) => new Promise<string>((resolve, reject) => {
	const reader = new FileReader();
	reader.onload = () => resolve((reader.result as string).split(',')[1]);
	reader.onerror = () => reject(reader.error);
	reader.readAsDataURL(blob);
});

export default function saveAs(content: Blob | string, name: string, options?: any) {
	const cap = (window as any).Capacitor;
	if (!cap?.isNativePlatform()) return fileSaver(content as any, name, options);

	const {Filesystem, Share} = cap.Plugins;
	const notify = (text: string) => (window as any).Blockbench.showQuickMessage(text, 3000);
	(async () => {
		const blob = typeof content == 'string' ? await (await fetch(content)).blob() : content;
		const data = await toBase64(blob);
		try {
			await Filesystem.writeFile({path: 'Blockbench/' + name, data, directory: 'DOCUMENTS', recursive: true});
			notify('Saved to Documents/Blockbench/' + name);
		} catch (err) {
			const {uri} = await Filesystem.writeFile({path: name, data, directory: 'CACHE'});
			await Share.share({title: name, files: [uri]});
		}
	})().catch(err => {
		console.error(err);
		notify('Could not save ' + name);
	});
}
