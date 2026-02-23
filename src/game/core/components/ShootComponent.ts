/**
 * @fileoverview 弾を発射するためのコンポーネント
 */

// import { Actor } from '../entities/Actor';
import { IComponent } from './IComponent';

export class ShootComponent implements IComponent {
	private cooldown = 0;

	constructor(
		// private owner: Actor,
		private fire: () => void,
		private intervalSec: number = 0.5, // デフォルトのクールダウン時間は500ms
		private delaySec: number = 0, // 発射前の遅延時間（オプション）
	) {
		this.cooldown = this.delaySec * 1000; // クールダウンをミリ秒に変換して初期化
	}

	update(_time: number, delta: number): void {
		this.cooldown -= delta;
		if (this.cooldown <= 0) {
			this.cooldown = this.intervalSec * 1000; // クールダウンをリセット
			this.fire(); // 弾を発射する関数を呼び出す
		}
	}
}
