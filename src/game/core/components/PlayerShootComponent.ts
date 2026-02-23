import { IComponent } from './IComponent';

export class PlayerShootComponent implements IComponent {
	private cooldown = 0;
	private shooting = true;

	constructor(
		private fire: () => void,
		private intervalSec: number = 0.5, // デフォルトのクールダウン時間は500ms
		private shootKey: Phaser.Input.Keyboard.Key | null = null,
	) {}

	setShooting(isShooting: boolean): void {
		this.shooting = isShooting;
	}

	update(_time: number, delta: number): void {
		if (!this.shooting) {
			this.cooldown = 0;
			return;
		}

		if (this.shootKey && !this.shootKey.isDown) {
			this.cooldown = 0;
			return;
		}

		this.cooldown -= delta / 1000; // ミリ秒を秒に変換して加算
		if (this.cooldown <= 0) {
			this.cooldown = this.intervalSec;
			this.fire();
		}
	}
}
