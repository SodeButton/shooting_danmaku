/**
 * @fileoverview パターンの型定義をまとめたファイル
 */

import { BulletPool } from '../bullets/BulletPool';
import { Actor } from '../entities/Actor';
import { Player } from '../entities/Player';

export type PatternContext = {
	owner: Actor;
	bulletPool: BulletPool;
	player?: Player;
};

export type PatternArgs = Record<string, number | string>;

export type PatternFunction = (context: PatternContext, args: PatternArgs) => void;
