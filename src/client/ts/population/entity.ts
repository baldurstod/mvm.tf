import { JSONArray, JSONObject } from 'harmony-types';
import { Controller } from '../controller';
import { EVENT_ENTITY_UPDATED } from '../controllerevents';
import { EntityAttribute } from './entityattribute';

export class Entity {
	isEntity = true as const;
	#name: string;
	#parent: Entity | null = null;
	readonly #childs = new Set<Entity>();
	readonly #attributes = new Map<string, EntityAttribute>();

	constructor(name: string) {
		this.#name = name;
		/*
				this.declareAttribute('Where', true);
				this.declareAttribute('Attributes', true);
				this.declareAttribute('Item', true);
				this.declareAttribute('Tag', true);
				this.declareAttribute('TeleportWhere', true);
				*/

		/*this.#attributes[Symbol.iterator] = function* () {
			for (let [name, set] of this.entries()) {
				if (set._multiple) {
					for (let [value] of set._value.entries()) {
						yield [name, value];
					}
				} else {
					yield [name, set._value];
				}
			}
		}*/
	}

	getName() {
		return this.#name;
	}

	clear() {
		this.#parent = null;
		this.#childs.clear();
		this.#attributes.clear();
	}

	getParent() {
		return this.#parent;
	}

	isDescendant(entity: Entity): boolean {
		let current: Entity | null = entity;
		while (current) {
			if (current == this) {
				return true;
			}
			current = current.getParent();
		}
		return false;
	}


	getRoot(): Entity {
		if (this.#parent) {
			return this.#parent.getRoot();
		} else {
			return this;
		}
	}

	addChild(child: Entity): void {
		this.#childs.add(child);
		child.#parent = this;
		this.dispatchUpdate();
	}

	dispatchUpdate() {
		Controller.dispatchEvent(new CustomEvent(EVENT_ENTITY_UPDATED, { detail: this }));
	}

	removeChild(child: Entity): void {
		if (this.#childs.has(child)) {
			this.#childs.delete(child);
			child.#parent = null;
			Controller.dispatchEvent(new CustomEvent(EVENT_ENTITY_UPDATED, { detail: this }));
		}
	}

	getChilds() {
		return this.#childs;
	}

	remove() {
		const parent = this.#parent;
		if (parent) {
			parent.removeChild(this);
		}
	}

	setAttributes(json: JSONObject): void {
		//console.log(json);
		for (const attributeJSON of json.attributes as JSONArray) {
			//console.info(attributeJSON);
			const attribute = new EntityAttribute(attributeJSON as any);
			this.#attributes.set(((attributeJSON as JSONObject).name as string).toLowerCase(), attribute);
			//console.info(attribute);
		}
	}

	addAttribute(attribute: EntityAttribute) {
		this.#attributes.set(attribute.getName().toLowerCase(), attribute);
	}

	getAttributes() {
		return this.#attributes;
	}

	/*
	#declareAttribute(attribute, multiple) {
		if (!this._attributes.has(attribute)) {
			let att = new EntityAttribute(multiple);
			this._attributes.set(attribute, att);
		}
	}
	*/

	setAttribute(name: string, value: any) {
		const attribute = this.#attributes.get(name.toLowerCase());
		if (!attribute) {
			console.error(`attribute ${name} not found in Entity.setAttribute()`, this);
			return;
		}

		attribute.setValue(value);
		this.dispatchUpdate();
	}

	hasAttribute(attribute: EntityAttribute) {
		throw 'TODO';
		/*
		let attrib = this._attributes.get(attribute);
		if (!attrib) {
			return false;
		} else {
			if (attrib._multiple) {
				return attrib._value.size > 0;
			} else {
				return true;
			}
		}
		*/
	}

	getAttribute(name: string) {
		return this.#attributes.get(name.toLowerCase());
	}

	removeAttribute(attribute: string): void {
		throw 'Error';
		//this._attributes.delete(attribute);
	}

	removeValues(name: string): void {
		this.#attributes.get(name.toLowerCase())?.clear();
	}

	getAttributeValue(name: string) {
		return this.#attributes.get(name.toLowerCase())?.getValue();
	}

	isValid(errors = new Set()) {
		this.check(errors);
		for (let child of this.#childs) {
			child.isValid(errors);
		}
		return errors;
	}

	check(errors: Set<any>) {
	}

	write() {
		return true;
	}

	getTemplate(name: string): any {
		for (const child of this.#childs) {
			const template = child.getTemplate(name);
			if (template) {
				return template;
			}
		}
	}


}
