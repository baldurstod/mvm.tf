import { createElement, defineHarmonySelect, defineHarmonyTab, defineHarmonyTabGroup, updateElement } from 'harmony-ui';
import { EntityView } from './entityview';


import '../../css/wavespawn.css';

import wavespawn from '../../json/attributes/wavespawn.json';
import { SpawnerView } from './spawners/spawner';
import { Spawner } from '../population/spawners/spawner';

defineHarmonySelect();
defineHarmonyTab();
defineHarmonyTabGroup();

export class WaveSpawnView extends EntityView {
	#htmlSpawner;
	#htmlSpawnerSelector;
	constructor(entity) {
		super(wavespawn, entity);
	}

	initHTML() {
		const htmlElement = super.initHTML();

		createElement('mvm-wave-spawn', {
			parent: htmlElement,
			childs: [
				createElement('div', {
					class: 'mvm-wave-spawn-controls',
					childs: [
						this.#htmlSpawnerSelector = createElement('select', {
							class: 'mvm-wave-spawn-controls-select',
							childs: [
								createElement('option', {
									value: 'Bot',
									innerText: 'Bot',
									selected: 1
								}),
								createElement('option', {
									value: 'RandomChoice',
									innerText: 'RandomChoice'
								}),
								createElement('option', {
									value: 'SentryGun',
									innerText: 'SentryGun'
								}),
								createElement('option', {
									value: 'Squad',
									innerText: 'Squad'
								}),
								createElement('option', {
									value: 'Tank',
									innerText: 'Tank'
								}),
							],
							events: {
								change: event => this.#changeSpawner(event),
							},
						}),
					],
				}),
				this.#htmlSpawner = createElement('div', {
					class: 'mvm-wave-spawn-spawner',
				}),
			]
		});

		updateElement(this.htmlTitle, { i18n: '#wave_spawn' });

		this.updateHTML();
		return htmlElement;
	}

	updateHTML() {
		if (!this.htmlInitialized) {
			return;
		}
		super.updateHTML();
		const entity = this.getEntity();
		const spawner = entity?.getSpawner();
		if (!spawner) {
			return;
		}

		const spawnerName = spawner.getSpawnerName();
		this.#htmlSpawnerSelector.value = spawnerName;
		const spawnerView = SpawnerView.getSpawner(spawnerName);
		spawnerView?.setEntity(spawner);
		this.#htmlSpawner.replaceChildren(spawnerView?.htmlElement);
	}

	#changeSpawner(event) {
		const spawner = Spawner.getSpawner(event.target.value);
		if (spawner) {
			this.getEntity()?.setSpawner(spawner);
		}
	}
}
