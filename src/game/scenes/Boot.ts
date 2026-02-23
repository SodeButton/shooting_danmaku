import { Scene } from 'phaser';

export class Boot extends Scene {
	constructor() {
		super('Boot');
	}

	preload() {
		//  Boot シーンは通常、プリローダーに必要なアセット（ゲームロゴや背景など）を読み込むために使用されます。
		//  Boot シーン自体にはプリローダーがないため、アセットのファイルサイズが小さいほど良いです。

		this.load.image('logo', 'assets/logo.png');
	}

	create() {
		this.scene.start('Preloader');
	}
}
