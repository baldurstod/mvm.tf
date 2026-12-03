import classIconsRemap from '../../../json/datas/classiconsremap.json';
import { CLASS_ICONS } from './classicons';

export function getClassIcon(classIcon: string): string {
	classIcon = classIcon?.toLowerCase();
	const remap = (classIconsRemap as Record<string, string>)[classIcon];
	return CLASS_ICONS[remap ?? classIcon] as string;
}
