import { DEFAULT_VALUE_FOR_TYPE } from './constants';

export type EntityAttributeType = 'integer' | 'float' | 'string';
export type EntityAttributeValue = any | Set<any>;

export class EntityAttribute {
	#name: string;
	#type: EntityAttributeType;
	#value: EntityAttributeValue;
	#min;
	#max;
	#list;
	#multiple: boolean;
	#default;

	constructor({ name, type = 'string', default: value, min, max, list, multiple = false }: { name: string, type: EntityAttributeType, default?: any, min?: number, max?: number, list?: any, multiple?: boolean }) {
		this.#name = name;
		this.#type = type;
		this.#min = min;
		this.#max = max;
		this.#list = list;
		this.#multiple = multiple;
		this.#default = value;

		if (value === undefined) {
			value = DEFAULT_VALUE_FOR_TYPE[type];
		}

		if (multiple) {
			this.#value = new Set();
		} else {
			this.#value = value;
		}
	}

	clear() {
		if (this.#multiple) {
			this.#value.clear();
		} else {
			this.#value = undefined;
		}
	}

	setValue(value: any) {
		switch (this.#type) {
			case 'integer':
				value = Number.parseInt(value);
				break;
			case 'float':
				value = Number.parseFloat(value);
				break;
		}

		if (this.#multiple) {
			if (Array.isArray(value) || value instanceof Set) {
				this.#value.clear();
				for (const v of value) {
					this.#value.add(v);
				}
			} else {
				this.#value.add(value);
			}
		} else {
			this.#value = value;
		}
	}

	getName() {
		return this.#name;
	}

	getValue() {
		return this.#value;
	}

	getType() {
		return this.#type;
	}

	getDefault() {
		return this.#default;
	}

	isMultiple() {
		return this.#multiple;
	}

	removeValue(value: any) {
		if (this.#multiple) {
			this.#value.delete(value);
		} else {
			this.#value = undefined;
		}
	}

	isDefault() {
		if (this.#multiple) {
			return this.#value.size == 0;
		} else {
			return this.#value == this.#default;
		}
	}
}
