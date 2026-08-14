function calculateEMI(){
  const P=Number(document.getElementById('amount').value)||0;
  const annual=Number(document.getElementById('rate').value)||0;
  const years=Number(document.getElementById('years').value)||0;
  const r=annual/12/100, n=years*12;
  let emi=0;
  if(P>0 && n>0){ emi = r===0 ? P/n : P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1); }
  const total=emi*n, interest=total-P;
  const money=v=>v.toLocaleString('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
  document.getElementById('emi').textContent=money(emi);
  document.getElementById('interest').textContent=money(Math.max(0,interest));
  document.getElementById('total').textContent=money(total);
}
function submitForm(e){
  e.preventDefault();
  document.getElementById('formMsg').textContent='Thank you. Your enquiry has been received. Please contact us directly on WhatsApp/phone for faster assistance.';
  e.target.reset();
}
calculateEMI();
