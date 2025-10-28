import { items } from "./data.js";
export const counts = {};
export let discountPercent = 0;
export function increase(id) {
	counts[id] = (counts[id] || 0) + 1;
	updateItemDisplay(id);
	updateTotal();
}
export function decrease(id) {
	if ((counts[id] || 0) > 0) {
		counts[id]--;
		updateItemDisplay(id);
		updateTotal();
	}
}
export function getCount(id) {
  return counts[id] ||0;
  
}
export function applyDiscount(code) {
  const lower=code.trim().toLowerCase();
  if (lower==='gold') discountPercent=20;
 else if (lower==='silver') discountPercent=15;
 else if (lower==='bronze') discountPercent=10;
  else discountPercent=0
  updateTotal();
}
export function updateTotal() {
	let subtotal = 0;
	items.forEach((item) => {
		subtotal += (counts[item.id] || 0) * price;
	});
  const serviceFee=Math.floor(subtotal*0.09);
  const discount=Math.floor(subtotal*(discountPercent/100));
  const final=subtotal+serviceFee-discount;
  document.getElementById('order-total').textContent=`${subtotal.toLocaleString('fa-IR')}تومان`;
  document.getElementById('discount-amount').textContent=`${discount.toLocaleString('fa-IR')}`;
  document.getElementById('service-fee').textContent=`${discount.toLocaleString('fa-IR')}`;
  document.getElementById('final-amount').textContent=`${final.toLocaleString('fa-IR')}`
}
function updateItemDisplay(id) {
  const countEl=document.getElementById(`count-${id}`);
  const totalEl=document.getElementById(`item-total-${id}`)
  const item=items.find(i=>i.id===id);
  const count=counts[id]||0;
  const total=count* item.price
  if(countEl) countEl.textContent=count;
  if(totalEl) totalEl.textContent=`${total.toLocaleString('fa-IR')}`
  
}

