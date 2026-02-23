/**
 * @fileoverview パターンレジストリクラスを定義する
 */

import { PatternFunction } from './PatternTypes';

export class PartternRegistory {
	private map = new Map<string, PatternFunction>();

	register(id: string, func: PatternFunction): void {
		this.map.set(id, func);
	}

	get(id: string): PatternFunction {
		const func = this.map.get(id);
		if (!func) {
			throw new Error(`Pattern with id "${id}" not found.`);
		}
		return func;
	}
}
