import { createElement } from 'harmony-ui';
import { Entity } from '../entity';

export class Spawner extends Entity {
	isSpawner = true as const;
	static #spawners = new Map<string, typeof Spawner>();

	static registerSpawner(spawnerClass: typeof Spawner) {
		this.#spawners.set(spawnerClass.getSpawnerName(), spawnerClass);
	}

	static getSpawner(name: string) {
		const spawnerClass = this.#spawners.get(name);
		if (spawnerClass) {
			return new spawnerClass('');
		}
	}

	getIcons() {
		return createElement('div');
	}

	static getSpawnerName(): string {
		throw new Error('override me');
		//return this.constructor.getSpawnerName();
	}

	isSingleSpawner() {
		return true;
	}

	needWhereAttribute() {
		return true;
	}

	setDefaultAttributes() {

	}
}
