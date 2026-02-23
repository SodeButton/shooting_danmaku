import {} from 'phaser';

export class EnemySpawner {
	constructor(private scene: Phaser.Scene) {}

	spawnEnemy() {
		const enemy = this.scene.add.rectangle(0, 0, 50, 50, 0xff0000);
		this.scene.tweens.add({
			targets: enemy,
			x: 1024,
			duration: 5000,
			onComplete: () => {
				enemy.destroy();
			},
		});
	}
}
