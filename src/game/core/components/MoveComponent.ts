/**
 * @fileoverview ゲーム内の移動に関するコンポーネントクラス
 */

import { IComponent } from './IComponent';
import { Actor } from '../entities/Actor';

export class MoveComponent implements IComponent {
	constructor(
		private actor: Actor,
		private speedX: number = 0,
		private speedY: number = 0,
	) {}

	update(_time: number, delta: number): void {
		this.actor.x += this.speedX * delta;
		this.actor.y += this.speedY * delta;
	}
}
