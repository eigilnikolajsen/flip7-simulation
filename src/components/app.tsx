import type { VoidComponent } from "solid-js";
import { onMount } from "solid-js";

import { ICONS } from "./icon";
import { Manager } from "./manager";

const App: VoidComponent = () => {
	onMount(() => {
		const link = document.createElement("link");
		link.rel = "stylesheet";
		link.href = `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&${ICONS.join("+")}`;
		document.head.append(link);
	});

	return (
		<main
			class="min-h-dvh wrap-break-word antialiased [font-synthesis:none]"
			aria-labelledby="app-heading"
		>
			<Manager />
		</main>
	);
};

export { App };
