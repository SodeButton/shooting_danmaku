/**
 * @fileoverview プレイヤーの弾のパターンを定義する。
 */

import { PatternFunction } from '../PatternTypes';

export const player001shootPattern: PatternFunction = (ctx, args) => {
	const speed = Number(args.speed ?? 200);

	ctx.bulletPool
		.spawn({
			x: ctx.owner.x - 10,
			y: ctx.owner.y - 20,
			textureKey: 'player_reimu_bullet',
			vx: 0,
			vy: -speed,
			power: 1,
			ttlSec: 1,
		})
		.setAlpha(0.6);

	ctx.bulletPool
		.spawn({
			x: ctx.owner.x + 10,
			y: ctx.owner.y - 20,
			textureKey: 'player_reimu_bullet',
			vx: 0,
			vy: -speed,
			power: 1,
			ttlSec: 1,
		})
		.setAlpha(0.6);

	const se = ctx.owner.scene.sound.add('se_player_shot');
	se.setVolume(0.01);
	se.play();
};
