import { Scene } from 'phaser';

export class Preloader extends Scene {
	constructor() {
		super('Preloader');
	}

	init() {
		//  Boot シーンでこの画像を読み込んだため、ここで表示できます
		this.add.image(
			(this.game.config.width as number) / 2,
			(this.game.config.height as number) / 2,
			'logo',
		);

		//  シンプルなプログレスバーです。これはバーのアウトラインです。
		this.add
			.rectangle(
				(this.game.config.width as number) / 2,
				(this.game.config.height as number) / 2 + 100,
				468,
				32,
			)
			.setStrokeStyle(1, 0xffffff);

		//  これが実際のプログレスバーです。進捗率に基づいて左から右へサイズが増加します。
		const bar = this.add.rectangle(
			(this.game.config.width as number) / 2 - 230,
			(this.game.config.height as number) / 2 + 100,
			4,
			28,
			0xffffff,
		);

		//  LoaderPlugin が発行する 'progress' イベントを使用してローディングバーを更新します
		this.load.on('progress', (progress: number) => {
			//  プログレスバーを更新します。progress は 0 から 1 の範囲の値で、読み込みの進行状況を表します。
			bar.width = 4 + 460 * progress;
		});
	}

	preload() {
		//  ゲームのアセットを読み込みます
		this.load.setPath('assets');

		this.load.image('background', 'back0.png');
		this.load.image('stg_frame', 'STG_Frame.png');
		this.load.spritesheet('enemy001', 'enemy/0.png', { frameWidth: 32, frameHeight: 32 });
		this.load.spritesheet('player_reimu', 'player/Reimudot.png', {
			frameWidth: 32,
			frameHeight: 48,
		});
		this.load.spritesheet('player_reimu_option', 'player/Reimudot.png', {
			frameWidth: 16,
			frameHeight: 16,
		});
		this.load.spritesheet('player_reimu_bullet', 'bullet/ReimuBullet001.png', {
			frameWidth: 16,
			frameHeight: 64,
		});
		this.load.spritesheet('bullet001', 'bullet/Bullet001.png', {
			frameWidth: 16,
			frameHeight: 16,
		});
		this.load.spritesheet('effect_circle', 'effect/effect_circle.png', {
			frameWidth: 128,
			frameHeight: 128,
		});

		this.load.audio('se_shot', 'se/tan00.wav');
		this.load.audio('se_player_shot', 'se/plst00.wav');

		this.load.audio('se_enemy_damage00', 'se/damage00.wav');
		this.load.audio('se_enemy_damage01', 'se/damage01.wav');
		this.load.audio('se_enemy_destroy00', 'se/enep00.wav');
	}

	create() {
		//  すべてのアセットが読み込まれたら、ゲームの他の部分で使用できるグローバルオブジェクトをここで作成すると便利です。
		//  例えば、ここでグローバルアニメーションを定義して、他のシーンで使用できます。

		this.anims.create({
			key: 'enemy001_idle',
			frames: this.anims.generateFrameNumbers('enemy001', { start: 3, end: 5 }),
			frameRate: 8,
			repeat: -1,
		});

		this.anims.create({
			key: 'player_reimu_idle',
			frames: this.anims.generateFrameNumbers('player_reimu', { start: 0, end: 4 }),
			frameRate: 10,
			repeat: -1,
		});

		//  メインメニューに移動します。カメラフェードなどのシーン遷移に置き換えることもできます。
		this.scene.start('Game');
	}
}
