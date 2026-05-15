import { render } from "solid-js/web";

import { App } from "./components/app";

import "./style.css"; // oxlint-disable-line no-unassigned-import

const root = document.querySelector("#app");
if (root) {
	render(() => <App />, root);
}
