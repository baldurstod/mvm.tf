import { createElement } from 'harmony-ui';
import botAttributes from '../../../json/attributes/bot.json';
import { Controller } from '../../controller';
import { EVENT_FOCUS_ENTITY } from '../../controllerevents';
import { getClassIcon } from '../../view/elements/classicon';
import { Spawner } from './spawner';

type BotClass = 'scout' | 'sniper' | 'soldier' | 'demoman' | 'medic' | 'heavyweapons' | 'pyro' | 'spy' | 'engineer';

const CLASS_TO_ICON = {
	'scout': 'scout',
	'sniper': 'sniper',
	'soldier': 'soldier',
	'demoman': 'demo',
	'medic': 'medic',
	'heavyweapons': 'heavy',
	'pyro': 'pyro',
	'spy': 'spy',
	'engineer': 'engineer',
}

export class BotSpawner extends Spawner {
	isBotSpawner = true as const;
	#templateName: string = '';
	//#template;
	constructor() {
		super();
		this.setAttributes(botAttributes);
		//super.setAttribute('Class', 'Scout');
		//super.setAttribute('ClassIcon', 'scout');
	}

	setAttribute(name: string, value: string) {
		switch (name.toLowerCase()) {
			case 'class':
				let valueLower = value.toLowerCase();
				if (valueLower == 'heavy') {
					value = 'Heavyweapons';
				}

				//super.setAttribute('ClassIcon', CLASS_TO_ICON[value.toLowerCase()]);
				break;
			case 'template':
				this.#templateName = value.toLowerCase();
				//this.#template = null;
				//console.info(value, this.getRoot());
				break;
		}

		super.setAttribute(name, value);
	}

	getIcon(): string {
		const classIcon = this.getAttributeValue('ClassIcon')?.toLowerCase();
		const className = this.getAttributeValue('Class')?.toLowerCase();
		return classIcon ?? CLASS_TO_ICON[className as BotClass] ?? '';
	}

	getIcons() {
		return createElement('img', {
			src: getClassIcon(this.getIcon()),
			events: {
				click: () => Controller.dispatchEvent(new CustomEvent(EVENT_FOCUS_ENTITY, { detail: this })),
			}
		});
	}

	getAttributeValue(name: string) {
		// First look at the defined value
		const attribute = this.getAttribute(name);
		if (attribute && !attribute.isDefault()) {
			return attribute.getValue();
		}

		//
		if (this.#templateName) {
			//#template
			const root = this.getRoot();
			if (root.isPopulation) {
				const template = root.getTemplate(this.#templateName);
				if (template) {
					// Template value are always sets
					let value = template.getAttributeValue(name);
					if (value) {
						if (attribute?.isMultiple()) {
							return value;
						} else {
							return value.values().next().value;
						}
					}
				}
			}
		}

		// Fallback to default attribute value
		return attribute?.getValue();
	}

	static getSpawnerName() {
		return 'Bot';
	}

	setDefaultAttributes() {
		this.setAttribute('class', 'scout');
	}
}

Spawner.registerSpawner(BotSpawner)
