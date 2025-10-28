export function createShopContainer() {
	const container = document.createElement("div");
	container.className =
		"justify-start overflow-y-auto max-h-[70vh] overflow-y-scroll mt-10  w-[100%] flex flex-col gap-2 px-8 lg:justify-center lg:items-start lg:flex-row rounded-xl";
	const leftCol = document.createElement("div");
	leftCol.className = "flex flex-col gap-4 w-full lg:1/2";
	leftCol.id = "left-col";
	const rightCol = document.createElement("div");
	rightCol.className = "flex flex-col gap-4 w-full lg:1/2";
	rightCol.id = "right-col";
	container.appendChild(leftCol);
	container.appendChild(rightCol);
	return container;
}
