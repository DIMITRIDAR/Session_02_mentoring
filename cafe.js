//First step : this code outputs the information that corner cafe is open

 const cafeName = "Corner Cafe";
 const customer = "Nino";
 const drink = "Latte";
 let numberOfGlasses = 1;
 let totalPrice = 6;
 let isPaid = false;

 /* I created two more variables. Mobile number was written down as a string due to 
 its personality : JavaScript vanished + and 0 symbols when it was declared as a number.
 Another variable that shows the number of table , was written down as a number */

 let mobileNumber = "+995 568 88385698";
 let tableNumber = 33;
 console.log(typeof mobileNumber, typeof tableNumber);

console.log(cafeName + " "  + "is open");
 console.log("Customer:"+ " " + customer);
 console.log("Order:"+ " " + numberOfGlasses +" " +  "x" + " " + drink);
 console.log("Total:" + " " +  totalPrice +" " +  "GEL");
 console.log("Paid:" + " " + isPaid);
 console.log(typeof customer ,typeof numberOfGlasses ,typeof isPaid);

 console.log(`Customer: ${customer}`);
 console.log(`Order: ${numberOfGlasses} x ${drink}`);
 console.log(`Total: ${totalPrice} GEL`);
 console.log(`Paid: ${isPaid}`);

 const orderLine = `Order: ${numberOfGlasses} x ${drink}`
 /*The variable created above remains the number of the order, even though
 we changed it below. The main reason : variable orderLone saved the number 
 of glasses as fixed and it does not have any relation with the variable
 numberOfGlasses anymore. Number of glasses in one again and forever, until we change it.
 */
 
 //Business requires to change the numbers of glasses, total price and  payment status
 numberOfGlasses = numberOfGlasses + 1;
 totalPrice = totalPrice + 6;
 isPaid = true;
 console.log("--- after changes ---");
 console.log(`Order: ${numberOfGlasses} x ${drink}`);
 console.log(`Total: ${totalPrice} GEL`);
 console.log(`Paid: ${isPaid}`);


 console.log(`
*************************************************
*        ------------------                     *        
*        Cafe: ${cafeName};                     *                
*        ------------------                     *        
*        Customer: ${customer};                        *
*        Mobile number : ${mobileNumber};     *                         
*        Order: ${numberOfGlasses} x ${drink};                      *
*        Table number : ${tableNumber};                     *                     
*        Total Price: ${totalPrice} GEL;                   *               
*        Paid: ${isPaid};                            *   
*                                               *   
*************************************************`)

console.log(orderLine); 



               
 