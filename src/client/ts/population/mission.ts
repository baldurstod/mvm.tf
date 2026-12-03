import mission from '../../json/attributes/mission.json';
import { Entity } from './entity';
import { Spawner } from './spawners/spawner';

export class Mission extends Entity {
	isMission = true as const;
	#spawner?: Spawner;

	constructor(name: string) {
		super(name);
		this.setAttributes(mission);
	}

	setSpawner(spawner: Spawner) {
		this.#spawner?.remove();
		this.addChild(spawner);
		this.#spawner = spawner;
		this.dispatchUpdate();
	}

	getSpawner() {
		return this.#spawner;
	}
}
