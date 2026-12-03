import { createElement, defineHarmonySelect, defineHarmonyTab, defineHarmonyTabGroup, HTMLHarmonyTabGroupElement, updateElement } from 'harmony-ui';
import '../../css/wave.css';
import wave from '../../json/attributes/wave.json';
import { Entity } from '../population/entity';
import { WaveSpawn } from '../population/wavespawn';
import { EntityView } from './entityview';
import { WaveSpawnView } from './wavespawnview';

export class WaveView extends EntityView {
	#htmlWaveSpawns?: HTMLHarmonyTabGroupElement;
	#htmlTabs = new Map();
	#htmlWaveSpawnsViews = new Map();
	constructor(entity: Entity) {
		super(wave, entity);
	}

	initHTML() {
		defineHarmonySelect();
		defineHarmonyTab();
		defineHarmonyTabGroup();
		const htmlElement = super.initHTML();
		htmlElement.classList.add('mvm-wave');
		this.#htmlWaveSpawns = createElement('harmony-tab-group', {
			parent: this.htmlChilds,
			class: 'mvm-waves-spawns',
		});

		updateElement(this.htmlTitle, { i18n: '#wave' });

		this.updateHTML();
		return htmlElement;
	}

	updateHTML() {
		super.updateHTML();
		const entity = this.getEntity();
		if (!entity) {
			return;
		}

		this.#htmlWaveSpawns?.clear();
		this.#htmlWaveSpawnsViews.clear();
		let waveSpawn = 0;
		for (const child of entity.getChilds()) {
			if (!(child as WaveSpawn).isWaveSpawn) {
				continue;
			}
			const waveSpawnView = new WaveSpawnView(child);

			const htmlTab = createElement('harmony-tab', {
				'data-text': ++waveSpawn,
				parent: this.#htmlWaveSpawns,
				child: waveSpawnView.htmlElement,
			});

			this.#htmlTabs.set(child, htmlTab);
			this.#htmlWaveSpawnsViews.set(child, waveSpawnView);
		}

		createElement('harmony-tab', {
			'data-text': '+',
			parent: this.#htmlWaveSpawns,
			events: {
				click: (event: Event) => {
					event.preventDefault();
					entity.addNewWaveSpawn();
				},
			}
		});
	}

	focusChildEntity(entity: Entity) {
		if (this.getEntity().isDescendant(entity)) {
			for (const [child, htmlTab] of this.#htmlTabs) {
				if (child.isDescendant(entity)) {
					htmlTab.activate();
					this.#htmlWaveSpawnsViews.get(child)?.focusChildEntity(entity);
					return;
				}
			}
		}
	}
}
