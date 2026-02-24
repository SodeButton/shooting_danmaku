import { Actor } from '../entities/Actor';

/**
 * ゲーム内のコンポーネントのインターフェースを定義します。
 * これにより、ゲーム内の様々な要素（プレイヤー、敵、弾など）が共通の構造を持ち、管理しやすくなります。
 * 各コンポーネントは、必要に応じてstart、update、destroyのメソッドを実装できます。
 */
export interface IComponent {
	init?(owner: Actor): void;
	start?(): void;
	update?(time: number, delta: number): void;
	destroy?(): void;
}
