import "./style.css"
import { items } from "./main/data.js";
import { renderItems } from './main/render.js';
import { applyDiscount } from './main/cart.js';
import {crateLayout} from './components/layout.js';
import { createHeader } from './components/header.js';
import { createShopContainer } from './components/shopContainer.js';
import { createOrderPanel } from './components/orderPanel.js';
document.addEventListener('DOMContentLoaded',()=>{
  const header=createHeader()
  const shopContainer=createShopContainer()
  const orderPanel=createOrderPanel()
  const rightPanel=document.createElement('div');
  rightPanel.className='w-full lg:w-[70%] bg-cyan-100 rounded-xl p-4 flex flex-col gap-4'
  rightPanel.appendChild(header);
  rightPanel.appendChild(shopContainer);
  const layout=crateLayout(orderPanel,rightPanel);
  console.log('خروجی renderItems:',renderItems(items))
  document.body.appendChild(layout);
  renderItems(items);

})

 