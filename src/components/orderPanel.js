export function createOrderPanel() {
	const panel = document.createElement("div");
	panel.className =
		"w-full lg:w-[30%] bg-[var(--color-bluelight)] h-fit rounded-xl bg-cyen-100";
	panel.id = "left-panel";
	panel.innerHTML = `
     <div id="summary-box" class="flex flex-col p-3 gap-2.5">
      <div class="flex justify-between"><span class="text-gray-800">جمع کل سفارشات:</span><span  id="order-total" class="text-gray-800">0تومان</span></div>
      <div class="flex justify-between"><span  class="text-gray-800">حق سرویس و کارمزد:</span><span id="service-fee" class="text-gray-800">0تومان</span></div>
      <div class="flex justify-between"><span class="text-gray-800" >تخفیف:</span><span id="discount-amount"  class="text-gray-800">0تومان</span></div>
      <div class="flex gap-0 "><input id="discount-code" class="bg-amber-50 text-gray-700 w-full h-8 rounded-b-sm rounded-t-sm rounded-r-sm" type="text"><button  id="apply-discount" class="w-10 h-8 bg-[hsl(186.58deg 100% 28.63%)] rounded-b-sm rounded-t-sm rounded-l-sm text-amber-50">✓</button></div>
      <div class="flex mt-10 justify-between items-center bg-amber-300 w-full h-8 rounded-sm px-2" ><span>مبلغ قابل  پرداخت:</span><span id="final-amount">0تومان</span></div>
      <button id="submit-order" class=" mt-1  px-2  h-10 rounded-sm bg-[hsl(186.58deg 100% 28.63%)] text-amber-50">ثبت سفارش</button>
    </div>
    
    `;
	return panel;
}
