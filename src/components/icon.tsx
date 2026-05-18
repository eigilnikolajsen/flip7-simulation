import type { VoidComponent } from "solid-js";

const ICONS = [
	"delete",
	"add",
	"play_arrow",
	"chevron_right",
	"analytics",
	"keyboard_arrow_down",
] as const satisfies string[];

interface Props {
	icon: (typeof ICONS)[number];
	class?: string;
}

const Icon: VoidComponent<Props> = (props) => (
	<span
		class={`material-symbols-outlined text-[1.125rem] leading-none select-none ${props.class ?? ""}`}
		aria-hidden="true"
	>
		{props.icon}
	</span>
);

export { Icon, ICONS };
