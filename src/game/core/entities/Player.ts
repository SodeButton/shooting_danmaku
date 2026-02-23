/**
 * @fileoverview プレイヤーキャラクターを表すクラス
 */

import {} from 'phaser';
import { Actor } from './Actor';
import { debugLogger } from '../../debug/DebugLogger';
/**
 * プレイヤーキャラクターを表すクラスです。
 * @property {Phaser.Scene} scene - プレイヤーが存在するシーン
 * @property {number} x - プレイヤーの初期X座標
 * @property {number} y - プレイヤーの初期Y座標
 * @property {string} texture - プレイヤーのテクスチャキー
 */
export class Player extends Actor {
	private cursors: Phaser.Types.Input.Keyboard.CursorKeys;
	private pad: Phaser.Input.Gamepad.Gamepad;
	private options: Phaser.GameObjects.Sprite[] = [];

	constructor(scene: Phaser.Scene, x: number, y: number, texture: string) {
		super(scene, x, y, texture);
		// プレイヤーの物理プロパティを設定します
		this.setCollideWorldBounds(true); // プレイヤーが画面外に出ないようにします

		// オプションを追加します。オプションはプレイヤーの周りに配置される小さなスプライトです。
		const option = scene.add.sprite(x, y - 32, 'player_reimu_option');
		option.setFrame(90);
		this.scene.add.existing(option);
		this.options.push(option);

		option.scene.events.on('postupdate', () => {
			option.setPosition(this.x, this.y - 32);
			option.setRotation(option.rotation + 0.2); // オプションを回転させる例
		});

		this.reviveBase({ x, y, textureKey: texture });

		if (this.scene.input.keyboard) {
			this.cursors = this.scene.input.keyboard.createCursorKeys();
		}

		// ゲームパッドが利用可能な場合は、最初のゲームパッドを取得します
		this.scene.input.gamepad?.once('connected', (pad: Phaser.Input.Gamepad.Gamepad) => {
			debugLogger.write('Gamepad connected:', pad.id);
			this.pad = pad;
		});
	}

	protected override preUpdate(time: number, delta: number): void {
		super.preUpdate(time, delta);
		// 入力
		if (this.cursors === undefined && this.pad === undefined) {
			return;
		}
		const moveDirection = new Phaser.Math.Vector2(0, 0);
		const ax = this.pad?.axes.length ? this.pad.axes[0].getValue() : 0;
		const ay = this.pad?.axes.length ? this.pad.axes[1].getValue() : 0;
		moveDirection.x = ax;
		moveDirection.y = ay;

		if (this.cursors.left.isDown || this.pad?.left) moveDirection.x--;
		if (this.cursors.right.isDown || this.pad?.right) moveDirection.x++;
		if (this.cursors.up.isDown || this.pad?.up) moveDirection.y--;
		if (this.cursors.down.isDown || this.pad?.down) moveDirection.y++;

		moveDirection.normalize();

		const speed = 200;
		this.setVelocity(moveDirection.x * speed, moveDirection.y * speed);
	}
}
