import { Scene } from 'phaser';
import { Enemy } from '../core/entities/Enemy';
import { Player } from '../core/entities/Player';
import { ShootComponent } from '../core/components/ShootComponent';
import { debugLogger } from '../debug/DebugLogger';
import { StgConfig } from '../main';
import { PlayerShootComponent } from '../core/components/PlayerShootComponent';
import { player001shootPattern } from '../core/partterns/patterns/Player001ShootPattern';
import { EnemyPool } from '../core/enemies/EnemyPool';
import { Bullet } from '../core/bullets/Bullet';
import { BulletPool } from '../core/bullets/BulletPool';
import { aim001Pattern } from '../core/partterns/patterns/aim001Pattern';

export class Game extends Scene {
	background: Phaser.GameObjects.TileSprite;
	player: Player;
	playerBulletPool: BulletPool;
	enemyPool: EnemyPool;
	enemyBulletPool: BulletPool;
	bgLayer: Phaser.GameObjects.Layer;
	enemyLayer: Phaser.GameObjects.Layer;
	playerLayer: Phaser.GameObjects.Layer;
	bulletLayer: Phaser.GameObjects.Layer;
	uiLayer: Phaser.GameObjects.Layer;

	constructor() {
		super('Game');
	}

	create() {
		{
			this.bgLayer = this.add.layer().setDepth(0);
			this.enemyLayer = this.add.layer().setDepth(10);
			this.playerLayer = this.add.layer().setDepth(20);
			this.bulletLayer = this.add.layer().setDepth(30);
			this.uiLayer = this.add.layer().setDepth(1000);
		}
		{
			// 物理ワールドの境界を設定します。これにより、アクターが画面外に出ないようになります。
			this.physics.world.setBounds(
				StgConfig.x - 10,
				StgConfig.y - 10,
				StgConfig.width + 20,
				StgConfig.height + 20,
			);

			// ステージのフレームを追加します
			const stgFrame = this.add.image(320, 240, 'stg_frame');
			this.uiLayer.add(stgFrame);

			// ゲームの背景を追加しますz
			this.background = this.add.tileSprite(StgConfig.x, StgConfig.y, 384, 700, 'background');
			this.background.setOrigin(0);
			this.bgLayer.add(this.background);

			this.enemyPool = new EnemyPool(this, this.enemyLayer); // 敵のプールを作成します
			this.playerBulletPool = new BulletPool(this, this.bulletLayer); // プレイヤーの弾プールを作成します
			this.enemyBulletPool = new BulletPool(this, this.bulletLayer); // 敵の弾プールを作成します

			this.player = new Player(this, 230, 400, 'player_reimu'); // プレイヤーを作成します
			this.playerLayer.add(this.player); // プレイヤーをプレイヤーレイヤーに追加します
			this.player.play('player_reimu_idle');
			this.player.addComponent(
				new PlayerShootComponent(
					() =>
						player001shootPattern(
							{
								owner: this.player,
								bulletPool: this.playerBulletPool,
							},
							{ speed: 900 },
						),
					0.04,
					this.input.keyboard?.addKey(Phaser.Input.Keyboard.KeyCodes.Z),
				),
			);

			this.physics.add.overlap(
				this.playerBulletPool.getGroup(),
				this.enemyPool.getGroup(),
				(b, e) => {
					const bullet = b as Bullet;
					const enemy = e as Enemy;
					if (!bullet.active || !enemy.active || !bullet.isAlive() || !enemy.isAlive()) {
						return;
					}
					enemy.damage(bullet.power);
					bullet.onHit(this.bulletLayer);
					bullet.disable();
				},
			);
		}

		debugLogger.init(this, this.uiLayer); // デバッグロガーを初期化します
		debugLogger.showFPS(this, this.uiLayer); // デバッグロガーを使用してFPSを表示します

		for (let i = 0; i < 10; i++) {
			const enemy = this.enemyPool.spawn({
				x: 48 + i * 40,
				y: 100,
				textureKey: 'enemy001',
				hp: 2,
				score: 100,
			});
			enemy.play('enemy001_idle');
			enemy.addComponent(
				new ShootComponent(
					() =>
						aim001Pattern(
							{
								owner: enemy,
								bulletPool: this.enemyBulletPool,
								player: this.player,
							},
							{ speed: 100 },
						),
					10,
					i * 1, // 敵ごとに発射タイミングをずらすための遅延
				),
			);
		}
	}

	update(_time: number, _delta: number): void {
		//  ゲームのロジックをここに追加します。例えば、プレイヤーの動き、敵の出現、スコアの更新などです。
		this.background.tilePositionY -= 1; // 背景をスクロールさせる例
	}
}
