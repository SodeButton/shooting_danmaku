/**
 * @fileoverview ゲーム内のアクター（プレイヤー、敵、弾など）の基底クラス
 */
import { IComponent } from '../components/IComponent';

export type ActorInit = {
	x: number;
	y: number;
	textureKey: string;
	frame?: string | number;
};

/**
 *  ゲーム内のアクター（プレイヤー、敵、弾など）を表すクラスです。
 *  @typedef {Phaser.Physics.Arcade.Sprite} Actor
 *  @property {Phaser.Scene} scene - アクターが存在するシーン
 *  @property {number} x - アクターの初期X座標
 *  @property {number} y - アクターの初期Y座標
 *  @property {string} texture - アクターのテクスチャキー
 */
export abstract class Actor extends Phaser.Physics.Arcade.Sprite {
	components: IComponent[] = [];
	protected alive = false;

	constructor(scene: Phaser.Scene, x: number, y: number, texture: string) {
		super(scene, x, y, texture);

		scene.add.existing(this);
		scene.physics.add.existing(this);

		this.disable(); // 初期状態ではアクターは無効化されているため、表示されませんし、物理的な衝突も発生しません。
	}

	protected reviveBase(init: ActorInit): void {
		if (init.textureKey) {
			this.setTexture(init.textureKey, init.frame as any);
		} else if (init.frame !== undefined) {
			this.setFrame(init.frame);
		}

		this.setPosition(init.x, init.y);

		const body = this.body as Phaser.Physics.Arcade.Body;
		body.enable = true;
		body.setVelocity(0, 0);
		body.setAcceleration(0, 0);
		body.setAngularVelocity(0);

		this.setActive(true);
		this.setVisible(true);

		this.alive = true;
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

	isAlive(): boolean {
		return this.alive;
	}

	/**
	 * アクターにコンポーネントを追加するためのメソッドです。コンポーネントは、アクターの機能や挙動を拡張するためのものです。
	 * @param component 追加するコンポーネント
	 * @returns 追加されたコンポーネント
	 */
	addComponent<T extends IComponent>(component: T): T {
		this.components.push(component);
		component.init?.(this);
		return component;
	}

	/**
	 * アクターから特定のタイプのコンポーネントを取得するためのメソッドです。
	 * @param type 取得したいコンポーネントのクラス
	 * @returns 取得されたコンポーネント、存在しない場合はundefined
	 */
	getComponent<T extends IComponent>(type: new (...args: any[]) => T): T | undefined {
		return this.components.find((component) => component instanceof type) as T | undefined;
	}

	/**
	 * アクターから特定のタイプのコンポーネントを削除するためのメソッドです。
	 * @param type 削除したいコンポーネントのクラス
	 * @return 削除されたコンポーネント、存在しない場合はundefined
	 */
	removeComponent<T extends IComponent>(type: new (...args: any[]) => T): T | undefined {
		const index = this.components.findIndex((component) => component instanceof type);
		if (index !== -1) {
			const [removed] = this.components.splice(index, 1);
			removed.destroy?.();
			return removed as T;
		}
		return undefined;
	}

	/**
	 * アクターからすべてのコンポーネントを削除するためのメソッドです。
	 */
	clearComponents(): void {
		this.components.forEach((component) => component.destroy?.());
		this.components = [];
	}

	/**
	 * アクターの状態を更新するためのメソッドです。各フレームで呼び出され、アクターのロジックを実行します。
	 * @param time 現在の時間（ミリ秒）
	 * @param delta 前のフレームからの経過時間（ミリ秒）
	 */
	protected override preUpdate(time: number, delta: number): void {
		super.preUpdate(time, delta);
		if (!this.alive) return;
		this.components.forEach((component) => component.update?.(time, delta));
	}

	/**
	 * アクターを破棄するためのメソッドです。コンポーネントのdestroyメソッドを呼び出し、コンポーネントリストをクリアします。
	 * @param fromScene
	 */
	override destroy(fromScene?: boolean): void {
		this.components.forEach((component) => component.destroy?.());
		this.components = [];
		super.destroy(fromScene);
	}
}
