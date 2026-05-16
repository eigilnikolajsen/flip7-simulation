import type { VoidComponent } from "solid-js";

const ICONS = [
	"delete",
	"add",
	"edit",
	"save",
	"cancel",
	"close",
	"open",
	"search",
	"filter",
	"sort",
	"refresh",
	"settings",
] as const satisfies string[];

interface Props {
	icon: (typeof ICONS)[number];
}

const Icon: VoidComponent<Props> = (props) => (
	<span class="material-symbols-outlined">{props.icon}</span>
);

export { Icon, ICONS };
