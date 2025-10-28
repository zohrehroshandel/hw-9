export function crateLayout(leftPanel,rightPanel) {
  const layout=document.createElement('div');
  layout.className='bg-hsl(196.06deg 100% 27.84% flex flex-col lg:flex-row gap-6 p-6';
  layout.appendChild(rightPanel);
  layout.appendChild(leftPanel);
  
}