/**
 * @fileoverview 敵キャラクターを表すクラスを定義する。
 */

import {} from 'phaser';
import { Actor } from './Actor';

export type EnemyInit = {
	x: number;
	y: number;
	textureKey: string;
	frame?: string | number;
	hp: number;
	score: number;
};

/**
 * 敵キャラクターを表すクラスです。
 * @typedef {Actor} Enemy
 * @property {Phaser.Scene} scene - 敵が存在するシーン
 * @property {number} x - 敵の初期X座標
 * @property {number} y - 敵の初期Y座標
 * @property {string} texture - 敵のテクスチャキー
 */
export class Enemy extends Actor {
	private hp: number = 1;
	private maxHp: number = 1;
	private hitFlashLock: boolean = false;
	// private score: number = 0;
	constructor(scene: Phaser.Scene, x: number, y: number, texture: string) {
		super(scene, x, y, texture);
	}

	revive(init: EnemyInit): void {
		this.setPosition(init.x, init.y);
		this.setTexture(init.textureKey, init.frame);

		this.hp = init.hp;
		this.maxHp = init.hp;
		// this.score = init.score;

		this.reviveBase(init);
	}

	damage(amount: number): void {
		this.hp -= amount;
		this.flashOnHit();

		if (this.hp > this.maxHp / 2) {
			const seDamage = this.scene.sound.add('se_enemy_damage00'); // 敵がダメージを受けたときのサウンドエフェクトを再生します
			seDamage.setVolume(0.05); // サウンドエフェクトの音量を調整します
			seDamage.play();
		} else {
			const seDamage = this.scene.sound.add('se_enemy_damage01'); // 敵がダメージを受けたときのサウンドエフェクトを再生します
			seDamage.setVolume(0.08); // サウンドエフェクトの音量を調整します
			seDamage.play();
		}

		if (this.hp <= 0) {
			const seDestroy = this.scene.sound.add('se_enemy_destroy00'); // 敵が破壊されたときのサウンドエフェクトを再生します
			seDestroy.setVolume(0.2); // サウンドエフェクトの音量を調整します
			seDestroy.play();

			const effect1 = this.scene.add
				.sprite(this.x, this.y, 'effect_circle')
				.setFrame(8)
				.setScale(0.1);
			this.scene.tweens.add({
				targets: effect1,
				scale: 0.8,
				duration: 300,
			});
			this.scene.tweens.add({
				targets: effect1,
				alpha: 0.3,
				duration: 300,
				ease: 'Cubic.easeIn',
				onComplete: () => {
					effect1.destroy();
				},
			});

			const effect2 = this.scene.add
				.sprite(this.x, this.y, 'effect_circle')
				.setFrame(8)
				.setScale(0)
				.setRotation(Phaser.Math.FloatBetween(0, Math.PI * 2));
			this.scene.tweens.add({
				targets: effect2,
				scaleX: 1.2,
				scaleY: 0.2,
				duration: 400,
			});
			this.scene.tweens.add({
				targets: effect2,
				alpha: 0.3,
				duration: 400,
				ease: 'Cubic.easeIn',
				onComplete: () => {
					effect2.destroy();
				},
			});

			const effect3 = this.scene.add
				.sprite(this.x, this.y, 'effect_circle')
				.setFrame(8)
				.setScale(0)
				.setRotation(Phaser.Math.FloatBetween(0, Math.PI * 2));
			this.scene.tweens.add({
				targets: effect3,
				scaleX: 1.2,
				scaleY: 0.2,
				duration: 400,
			});
			this.scene.tweens.add({
				targets: effect3,
				alpha: 0.3,
				duration: 400,
				ease: 'Cubic.easeIn',
				onComplete: () => {
					effect3.destroy();
				},
			});

			this.disable();
		}
	}

	private flashOnHit(): void {
		// ダメージを受けたときのフラッシュエフェクトを実装する場合は、ここにコードを追加します。
		if (this.hitFlashLock) {
			return;
		}
		this.hitFlashLock = true;

		this.scene.tweens.add({
			targets: this,
			alpha: 0.5,
			duration: 100,
			yoyo: true,
			onComplete: () => {
				this.setAlpha(1);
				this.hitFlashLock = false;
			},
		});
	}
}
