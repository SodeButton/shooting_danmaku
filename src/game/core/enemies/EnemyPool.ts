/**
 * @fileoverview 敵のプールを管理するクラスを定義する。
 */

import { Enemy, EnemyInit } from '../entities/Enemy';
export class EnemyPool {
	private group: Phaser.Physics.Arcade.Group;

	constructor(
		scene: Phaser.Scene,
		private enemyLayer: Phaser.GameObjects.Layer,
		maxSize: number = 100,
	) {
		this.group = scene.physics.add.group({
			classType: Enemy,
			maxSize: maxSize,
		});
	}

	spawn(init: EnemyInit): Enemy {
		const enemy = this.group.get(init.x, init.y, init.textureKey) as Enemy;

		this.enemyLayer.add(enemy);
		enemy.setToTop();
		enemy.revive(init);

		return enemy;
	}

	getGroup(): Phaser.Physics.Arcade.Group {
		return this.group;
	}
}
