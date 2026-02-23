/**
 * @fileoverview BulletPoolクラスは、ゲーム内で使用される弾のオブジェクトプールを管理します。
 */

import { Bullet, BulletInit } from './Bullet';

export class BulletPool {
	private group: Phaser.Physics.Arcade.Group;

	constructor(
		scene: Phaser.Scene,
		private bulletLayer: Phaser.GameObjects.Layer,
		maxSize: number = 10000,
	) {
		this.group = scene.physics.add.group({
			classType: Bullet,
			maxSize: maxSize,
		});
	}

	spawn(init: BulletInit): Bullet {
		const bullet = this.group.get(init.x, init.y, init.textureKey) as Bullet;
		bullet.revive(init);
		this.bulletLayer.add(bullet); // 弾を弾レイヤーに追加します
		bullet.setToTop();
		return bullet;
	}

	getGroup(): Phaser.Physics.Arcade.Group {
		return this.group;
	}
}
