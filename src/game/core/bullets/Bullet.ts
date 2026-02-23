/**
 * @fileoverview 弾クラスを定義するファイルです。
 */

export type BulletInit = {
	x: number;
	y: number;
	textureKey: string;
	frame?: string | number;
	vx: number;
	vy: number;
	power: number;
	ttlSec: number; // 寿命
};

export class Bullet extends Phaser.Physics.Arcade.Sprite {
	power: number = 1;
	private ttl: number = 0; // ミリ秒単位の寿命
	protected alive: boolean = false;

	constructor(scene: Phaser.Scene, x: number, y: number, texture: string) {
		super(scene, x, y, texture);

		scene.add.existing(this);
		scene.physics.add.existing(this);

		this.disable(); // 初期状態では弾は無効化されているため、表示されませんし、物理的な衝突も発生しません。
	}

	revive(init: BulletInit): void {
		this.setPosition(init.x, init.y);
		this.setTexture(init.textureKey, init.frame);
		this.setToTop();

		this.power = init.power;
		this.ttl = init.ttlSec;
		this.alive = true;

		const body = this.body as Phaser.Physics.Arcade.Body;
		body.enable = true;
		body.setVelocity(init.vx, init.vy);

		this.setActive(true);
		this.setVisible(true);
	}

	disable(): void {
		this.alive = false;

		const body = this.body as Phaser.Physics.Arcade.Body;
		if (body) {
			body.stop();
			body.enable = false;
		}
		this.setActive(false);
		this.setVisible(false);
	}

	onHit(bulletLayer: Phaser.GameObjects.Layer): void {
		const fx = this.scene.add.sprite(this.x, this.y, this.texture.key, this.frame.name);
		fx.setOrigin(0.5, 1.6);
		fx.setOrigin(0.5, 0.5);
		fx.postFX.addColorMatrix().blackWhite();
		fx.setTintFill(0xffffff);
		fx.setAlpha(0.8);
		bulletLayer.add(fx);

		fx.scene.tweens.add({
			targets: fx,
			y: fx.y - 80,
			scale: 1.2,
			alpha: 0,
			duration: 200,
			ease: 'Quad.easeIn',
			onComplete: () => {
				fx.destroy();
			},
		});
	}

	isAlive(): boolean {
		return this.alive;
	}

	preUpdate(time: number, delta: number): void {
		super.preUpdate(time, delta);
		if (!this.alive) {
			return;
		}

		this.ttl -= delta / 1000; // ミリ秒を秒に変換して減算
		if (this.ttl <= 0) {
			this.disable();
		}
	}
}
