$(document).ready(function() {
    $("#placeOrder").click(function() {
    let rainbowQty = parseInt($("#rainbow").val()) || 0;
    let chocoQty = parseInt($("#choco").val()) || 0;
    let redQty = parseInt($("#red").val()) || 0;
    let blackQty = parseInt($("#black").val()) || 0;
    
    // Prices
    let rainbowPrice = 300;
    let chocoPrice = 200;
    let redPrice = 250;
    let blackPrice = 350;
    
    // Total calculation
    let total = (rainbowQty * rainbowPrice) +
    (chocoQty * chocoPrice) +
    (redQty * redPrice) +
    (blackQty * blackPrice);
    
    $("#totalPrice").html("Total Price: Rs. " + total);
    });
    
    $("#purchase").click(function() {
    alert("🎉 Thank you for your purchase! Your order has been placed.");
    });
    });
    