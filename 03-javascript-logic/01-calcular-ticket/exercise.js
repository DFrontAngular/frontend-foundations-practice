
export function calculateCartTotal(items, taxRate) {
  var subtotal = 0;
  var tax = 0;
  var total = 0;
  var itemCount = 0;
  items.forEach(element => {
    var productSubtotal = element.price * element.quantity
    var productTax = productSubtotal * taxRate
    
    subtotal += productSubtotal
    tax += productTax
    itemCount += element.quantity
  });

total = subtotal + tax;

return {subtotal: subtotal, tax: tax, total: total, itemCount: itemCount}

}
