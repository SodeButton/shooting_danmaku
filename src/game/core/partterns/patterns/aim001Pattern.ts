/**
 * @fileoverview プレイヤー狙い撃ちパターン
 */

import { debugLogger } from '../../../debug/DebugLogger';
import { PatternFunction } from '../PatternTypes';

export const aim001Pattern: PatternFunction = (ctx, args) => {
	const speed = Number(args.speed ?? 200);

	if (!ctx.player) {
		return;
	}
	for (let i = 0; i < 36; i++) {
		const angle =
			Phaser.Math.Angle.Between(ctx.owner.x, ctx.owner.y, ctx.player.x, ctx.player.y) +
			Phaser.Math.DegToRad(-20 + i * 10);
		const vx = Math.cos(angle) * speed;
		const vy = Math.sin(angle) * speed;

		ctx.bulletPool.spawn({
			x: ctx.owner.x,
			y: ctx.owner.y,
			textureKey: 'bullet001',
			vx: vx,
			vy: vy,
			power: 1,
			ttlSec: 10,
		});
	}

	const frame = ctx.owner.scene.game.getFrame() ?? -1; // フレーム数を取得（フレーム数が取得できない場合は-1/60を使用）
	if (frame !== -1) {
		if (ctx.owner.scene.data.get('lastShotFrame') === frame) {
			return; // 同じフレームで既に発射している場合は何もしない
		}
		ctx.owner.scene.data.set('lastShotFrame', frame);
	}

	ctx.owner.scene.sound.play('se_shot', {
		volume: 0.02,
	});
};
