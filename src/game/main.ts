import { Boot } from './scenes/Boot';
import { GameOver } from './scenes/GameOver';
import { Game as MainGame } from './scenes/Game';
import { MainMenu } from './scenes/MainMenu';
import { Game } from 'phaser';
import { Preloader } from './scenes/Preloader';

export const StgConfig = {
	x: 32,
	y: 16,
	width: 384,
	height: 448,
};

//  ゲーム設定の詳細情報は以下のリンクを参照してください:
//  https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config: Phaser.Types.Core.GameConfig = {
	type: Phaser.WEBGL,
	width: 640,
	height: 480,
	parent: 'game-container',
	backgroundColor: '#000000',
	scene: [Boot, Preloader, MainMenu, MainGame, GameOver],
	fps: {
		target: 60,
		forceSetTimeOut: true,
	},
	scale: {
		mode: Phaser.Scale.FIT,
		autoCenter: Phaser.Scale.CENTER_BOTH,
	},
	physics: {
		default: 'arcade',
		arcade: {
			debug: false,
		},
	},
	pixelArt: false,
	input: {
		gamepad: true,
	},
};

const StartGame = (parent: string) => {
	return new Game({ ...config, parent });
};

export default StartGame;
