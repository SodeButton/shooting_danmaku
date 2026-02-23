/**
 * @fileoverview デバッグ用のロガークラス
 */

import { StgConfig } from '../main';

/**
 * デバッグ用のロガークラス。ゲームの開発中に、さまざまな情報をコンソールに出力するために使用されます。
 */
class DebugLogger {
	private fpsText: Phaser.GameObjects.Text;
	private logs: string[] = [];
	private logText: Phaser.GameObjects.Text;
	constructor() {}

	init(scene: Phaser.Scene, uiLayer: Phaser.GameObjects.Layer): void {
		this.logText = scene.add.text(32, 16, '', {
			fontFamily: 'Arial',
			fontSize: 12,
			color: 'rgba(255, 255, 255, 0.5)',
			backgroundColor: 'rgba(0, 0, 0, 0.5)',
			maxLines: 10,
			fixedWidth: StgConfig.width as number,
		});
		uiLayer.add(this.logText);
		this.logText.setAlpha(0); // 初期状態では非表示にします
	}

	write(...args: any[]): void {
		console.log(...args);
		this.logs.push(
			args.map((arg) => (typeof arg === 'object' ? JSON.stringify(arg) : String(arg))).join(' '),
		);
		let logContent = '';
		// ログを最後から出力する

		for (let i = this.logs.length - 1; i >= 0; i--) {
			logContent += this.logs[i] + '\n';
			if (this.logs.length - i > 10) {
				// ログの最大長を制限する
				break;
			}
		}
		logContent = logContent.trim(); // 末尾の改行を削除します
		if (this.logText) {
			this.logText.setAlpha(1); // ログテキストを表示します
			this.logText.setText(logContent);
			this.logText.scene.tweens.killTweensOf(this.logText); // 既存のフェードアウトアニメーションを停止します
			this.logText.scene.tweens.add({
				targets: this.logText,
				alpha: 0,
				duration: 3000,
				ease: Phaser.Math.Easing.Quintic.In,
			});
		}
	}

	showFPS(scene: Phaser.Scene, uiLayer: Phaser.GameObjects.Layer): void {
		this.fpsText = scene.add
			.text(0, scene.game.config.height as number, 'FPS: 0', {
				fontFamily: 'Arial',
				fontSize: 12,
				color: '#ffffff',
			})
			.setOrigin(0, 1);
		uiLayer.add(this.fpsText);

		scene.events.on('postupdate', () => {
			if (this.fpsText) {
				const fps = scene.game.loop.actualFps.toFixed(2);
				this.fpsText.setText(`FPS: ${fps}`);
			}
		});
	}

	hideFPS(): void {
		if (this.fpsText) {
			this.fpsText.destroy();
		}
	}
}

export const debugLogger = new DebugLogger();
