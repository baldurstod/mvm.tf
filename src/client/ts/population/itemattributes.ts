import itemAttributes from '../../json/attributes/itemattributes.json';
import { Entity } from './entity';
import { EntityAttribute } from './entityattribute';

export class ItemAttributes extends Entity {
	isItemAttributes = true as const;

	constructor(name: string) {
		super(name);
		this.setAttributes(itemAttributes);
	}

	setAttribute(name: string, value: any) {
		let attribute = this.getAttribute(name);
		if (!attribute) {
			// It's an item attribute
			attribute = new EntityAttribute({
				name: name,
				type: 'string',
			});
			this.addAttribute(attribute);
		}

		attribute.setValue(value);
	}
}
