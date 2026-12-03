import { createElement } from 'harmony-ui';
import wavespawn from '../../json/attributes/wavespawn.json';
import { Entity } from './entity';
import { Spawner } from './spawners/spawner';
import { ValidityError } from './validityerror';

export class WaveSpawn extends Entity {
	isWaveSpawn = true as const;
	#spawner?: Spawner;

	constructor(name: string) {
		super(name);
		this.setAttributes(wavespawn);
		this.setAttribute('TotalCount', 1);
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

	getIcons() {
		const totalCount = Number(this.getAttributeValue('TotalCount'));

		let text = '';
		if (totalCount != 1) {
			text += `${totalCount} * `;
		}

		return createElement('div', {
			class: 'wave-spawn',
			childs: [
				createElement('span', {
					class: 'count',
					innerText: text,
				}),
				this.#spawner?.getIcons(),
			],
		});
	}

	check(errors: Set<any>) {
		const needWhere = this.#spawner?.needWhereAttribute();
		if (needWhere) {
			const where = this.getAttribute('where');
			if (where?.getValue().size == 0) {
				errors.add(new ValidityError(this, 'Missing where attribute', 'where'));
			}
		}
	}

	getCurrency() {
		return Number(this.getAttributeValue('TotalCurrency'));
	}
}
