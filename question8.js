let price;
let qnty;
let customerType;
let discount;
let finalProice;
let isHoliday = true;

const calculateDiscount = (price, customerType,isHoliday)=>{
finalProice= total - discount;
if (customerTypee=== "Regular Customer" && price >5000) {
       discount = price*0.05;
       
}else if (customerType === "Member") {

   discount = price*10/100;
} else if (customerType === "VIP") {
    discount = price* 20/100;

    if(isHoliday){
        OnHolidaydiscount= price*0.05;
    }
    ViTotal=OnHolidaydiscount+discount
console,log(ViTotal);
}else{
    console.log("")

}
}
calculateDiscount(20000, "VIP",isHoliday)