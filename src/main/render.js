import { items } from "./data.js";
import { decrease, getCount, increase } from "./cart.js";
items

export function renderItems(items) {
	const leftCol = document.getElementById("left-col");
	const rightCol = document.getElementById("right-col");
  console.log('items:',items)
	items.slice(0, 5).forEach((item) => leftCol.appendChild(createCard(item)));
	items.slice(5).forEach((item) => rightCol.appendChild(createCard(item)));
	items.forEach((item) => {
		const incBtn = document.getElementById(`inc-${item.id}`);
		const decBtn = document.getElementById(`dec-${item.id}`);
		if (incBtn) incBtn.addEventListener("click", () => increase(item.id));
		if (decBtn) decBtn.addEventListener("click", () => decrease(item.id));
	});
}
function createCard(item) {
  const card=document.createElement('div');
  card.className='flex gap-1 bg-[hsl(199.35deg 88.57% 93.14%)] p-2 relative rounded-xl'
  card.innerHTML=`
  <div><img class="w-25 rounded-2xl" src="${item.image}" alt=""></div>
<div class="flex flex-col gap-1  px-2 "><h4  id="name-2">${item.name}</h4>
<p class="text-gray-800">${item.price.toLocaleString('fa-IR')}</p> <div class=  "flex justify-between items-center mt-6.5 "><div class="flex gap-0 justify-center items-center"><button id="inc-${item.id}" class=" bg-[hsl(186.58,100%,28.63%)] w-5 h-5 rounded-b-sm rounded-t-sm rounded-r-sm text-sm text-amber-50 ">+</button><span class="inline-block w-5 h-5  text-sm text-center">${getCount(item.id)}</span><button id="dec-${item.id}" class="bg-[hsl(186.58,100%,28.63%)] rounded-b-sm rounded-t-sm w-5 h-5  text-sm text-amber-50">-</button></div><p id="item-total-${item.id}" class=" absolute left-1 pl-4 text-gray-800 ">0تومان</p></div></div>
  `
  return card;
  //comit
}