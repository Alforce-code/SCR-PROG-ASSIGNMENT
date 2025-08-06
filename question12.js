
const orderLiteral = {
    orderId: "ORD-2025-00456",
    customer: {
        customerId: "CUST-1001",
        name: "John Doe",
        email: "joe.doe@hmail.com"
    },
    address: [
        { street: "45 independence Drive", city: "Lilongwe" },
        { country: "Malawi", postalCode: "265" }
    ],
    items: [{
        productid: "P-001",
        name: "Wireless mOUSE",
        quantity: "2",
        price: 7500,
    },
    {
     productid:  "p-002",
    name: "Mechanical Keybord",
    quantity: "1",
    price: 25500,
    }],


    payment:
        {
          method:"Mobile Money",
          phone: "0999524422",
          transactionId:"TXN-900123",
          sucess:true
        },

    delivery:
        {
          method:"courier",
          status: "In Transit",
          estimatedDelivery:"2025-08-10",
          sucess:true
        },
        
    
       discountCodes:
        {
          code:"NEWSER10",
          CODE2: "FREESHIP",
         
        },
         
    
    
       orderTotal:
        {
          total:40500,
         
        },
        
    
       createdAt:
        {
          date:"2025-08-04T14:25:00Z",
          
         
        },
         
   updatedAt:
        {
          date:"2025-08-04T09:25:00Z",
          
         
        },      
};


class order {
    constructor(orderid,customer,address,items,payment,delivery,discountCodes,orderTotal,createdAt,updatedAt) {
        this.orderIdd = orderid;
        this.customer = customer;
        this.items = items;
        this.payment = payment;
        this.delivery = delivery;
        this.discountCodes =discountCodesy;
        this.orderTotal = orderTotal;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}

const orderClass = new order(
   "ORD-2025-00456" {
        customerId: "CUST-1001",
        name: "John Doe",
        email: "joe.doe@hmail.com"
    },
     [
        { street: "45 independence Drive", city: "Lilongwe" },
        { country: "Malawi", postalCode: "265" }
    ],
 [{
        productid: "P-001",
        name: "Wireless mOUSE",
        quantity: "2",
        price: 7500,
    },
    {
     productid:  "p-002",
    name: "Mechanical Keybord",
    quantity: "1",
    price: 25500,
    }],
        {
          method:"Mobile Money",
          phone: "0999524422",
          transactionId:"TXN-900123",
          sucess:true
        },
        {
          method:"courier",
          status: "In Transit",
          estimatedDelivery:"2025-08-10",
          sucess:true
        },
    
        {
          code:"NEWSER10",
          CODE2: "FREESHIP",
         
        },
         
        {
          total:40500,
         
        },
        
        {
          date:"2025-08-04T14:25:00Z",
          
         
        },
         
        {
          date:"2025-08-04T09:25:00Z",
          
         
        }, 
);


function orderFunc( orderid,customer,address,items,payment,delivery,discountCodes,orderTotal,createdAt,updatedAt) {
    {
        this.orderIdd = orderid;
        this.customer = customer;
        this.items = items;
        this.payment = payment;
        this.delivery = delivery;
        this.discountCodes =discountCodesy;
        this.orderTotal = orderTotal;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}

const orderFunc = new orderFuncFunc(
     "ORD-2025-00456" {
        customerId: "CUST-1001",
        name: "John Doe",
        email: "joe.doe@hmail.com"
    },
     [
        { street: "45 independence Drive", city: "Lilongwe" },
        { country: "Malawi", postalCode: "265" }
    ],
 [{
        productid: "P-001",
        name: "Wireless mOUSE",
        quantity: "2",
        price: 7500,
    },
    {
     productid:  "p-002",
    name: "Mechanical Keybord",
    quantity: "1",
    price: 25500,
    }],
        {
          method:"Mobile Money",
          phone: "0999524422",
          transactionId:"TXN-900123",
          sucess:true
        },
        {
          method:"courier",
          status: "In Transit",
          estimatedDelivery:"2025-08-10",
          sucess:true
        },
    
        {
          code:"NEWSER10",
          CODE2: "FREESHIP",
         
        },
         
        {
          total:40500,
         
        },
        
        {
          date:"2025-08-04T14:25:00Z",
          
         
        },
         
        {
          date:"2025-08-04T09:25:00Z",
          
         
        }, 
);



orderLiteral.items.push({
   productid: "P-003",
        name: "A rouer",
        quantity: "2",
        price: 72000,
});

orderLiteral.payment.transactionId="CTX-3433-SC4455";
orderLiteral.orderTotal=78000


const orderJSON = JSON.stringify(orderLiteral);
console.log("JSON representation:", orderJSON);

const orderFromJSON = JSON.parse(orderJSON);
console.log("JS object from JSON:", orderFromJSON);


