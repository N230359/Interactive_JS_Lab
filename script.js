// console.log("Campus Canteen Javascript Connected Successfully!");
console.log("Welcome to Campus Canteen..!")

// Variables
const canteenName ="RGUKT canteen";
let totalOrders = 0;
const gstRate = 5;

// Calculate GST

function calculateGST(amount) {

    let gstAmount = (amount * gstRate) / 100;

    return gstAmount;
}
// Calculate Discount using Arrow Function

const calculateDiscount = (amount) => {
    return amount * 0.10;
};
// let fooditem = "Biryani";
// let price = 150;
// let quantity = 2;

// Display values
console.log(canteenName);
// console.log(fooditem);
// console.log(price);
// console.log(quantity);
console.log(totalOrders);
console.log(gstRate);

// Total Price
// 
// Understanding Variable Scope

if (true) {
    var college = "RGUKT";
    let department = "CSE";
    const year = "First Year";

    console.log(college);
    console.log(department);
    console.log(year);

    // Display variable values on the webpage
    document.getElementById("variableOutput").innerHTML = `
        <h3>Variable Output</h3>
        <p>Canteen Name: ${canteenName}</p>
        <p>Total Orders: ${totalOrders}</p>
        <p>GST Rate: ${gstRate}%</p>
        <p>College: ${college}</p>
        <p>Department: ${department}</p>
        <p>Year: ${year}</p>
    `;
}

// Accessing var outside the block
console.log(college);

// JavaScript Functions
// IIFE - Immediately Invoked Function Expression

(function() {

    console.log("IIFE executed successfully!");

})();
// Function Scope Demonstration

function demonstrateFunctionScope() {

    let studentName = "Priya";

    console.log("Student Name: " + studentName);

}
// Lexical Scope Demonstration

function outerFunction() {

    let collegeName = "RGUKT";

    function innerFunction() {

        console.log("College Name: " + collegeName);

    }

    innerFunction();

}

outerFunction();

demonstrateFunctionScope();
function showMessage() {
    document.getElementById("functionOutput").textContent =
        "Hello! Welcome to Campus Canteen.";
}

// Block Scope Demonstration

{
    let subject = "JavaScript";

    console.log("Subject: " + subject);
}

// Function with Parameters

function greetCustomer(name) {
    document.getElementById("functionOutput").textContent =
        "Hello " + name + "! Welcome to Campus Canteen.";
}
// Function with Return Value

function calculatePrice(price, quantity) {
    let total = price * quantity;
    return total;
}

// Function Expression Demonstration

const calculateArea = function(length, width) {

    return length * width;

};
// Default Parameters Demonstration

function greetStudent(name = "Student") {

    console.log("Welcome, " + name + "!");

}
// Callback Function Demonstration

function processOrder(foodName, callback) {

    console.log(foodName + " is being prepared.");

    callback();

}

function orderReady() {

    console.log("Your food is ready!");

}
// this Keyword Demonstration

const student = {
    name: "Priya",
    department: "CSE",

    displayDetails: function() {

        console.log("Name: " + this.name);
        console.log("Department: " + this.department);

    }
};

student.displayDetails();

processOrder("Veg Fried Rice", orderReady);
greetStudent();
greetStudent("Priya");

console.log("Area: " + calculateArea(10, 5));

// Calling the function
let billAmount = calculatePrice(80, 2);

console.log("Total Food Price: ₹" + billAmount);

// JavaScript Click Event

document.getElementById("eventButton").addEventListener("click", function() {

    document.getElementById("eventOutput").textContent =
        "Great! You successfully triggered a click event.";

});

// JavaScript Mouseover Event

document.getElementById("mouseOutput").addEventListener("mouseover", function() {

    document.getElementById("mouseOutput").textContent =
        "You moved your mouse over this paragraph!";

});

// JavaScript Keydown Event

document.getElementById("keyInput").addEventListener("keydown", function(event) {

    document.getElementById("keyOutput").textContent =
        "You pressed the key: " + event.key;

});

// JavaScript Event Trigger

document.getElementById("changeButton").addEventListener("click", function() {

    document.body.style.backgroundColor = "lightblue";

});

// Custom Alert Function

function showPopup() {
    alert("Welcome to Campus Canteen! Enjoy your food.");
}

// Custom Confirm Function

function confirmOrderPopup() {

    let userChoice = confirm("Do you want to continue?");

    if (userChoice) {
        alert("You selected OK!");
    }
    else {
        alert("You selected Cancel!");
    }

}
// Custom Prompt Function

function getCustomerName() {

    let customer = prompt("Please enter your name:");

    if (customer !== null && customer.trim() !== "") {
        alert("Welcome to Campus Canteen, " + customer + "!");
    }
    else {
        alert("You did not enter a name.");
    }

}

// Food Menu Data

const foodMenu = [
    {
        id: 1,
        name: "Veg Fried Rice",
        price: 80,
        image: "https://images.unsplash.com/photo-1687020836451-41977907509e?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Chicken Biryani",
        price: 150,
        image: "https://images.unsplash.com/photo-1559528896-c5310744cce8?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Masala Dosa",
        price: 60,
        image: "https://images.unsplash.com/photo-1743517894265-c86ab035adef?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Sandwich",
        price: 50,
        image: "https://images.unsplash.com/photo-1778362561139-84fc85c97fe0?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Fresh Juice",
        price: 40,
        image: "https://images.unsplash.com/photo-1705322149807-f5ef99a313f9?auto=format&fit=crop&w=800&q=80"
    }
];
let cart =[] ;
// Display Food Items

function displayFoodMenu() {

    const foodContainer = document.getElementById("foodItems");

    foodContainer.innerHTML = "";

    foodMenu.forEach(function(food) {

        const foodCard = document.createElement("div");
        foodCard.setAttribute("data-aos", "fade-up");
        foodCard.setAttribute("data-tilt", "");
        foodCard.innerHTML = `
            <img src="${food.image}" alt="${food.name}">
            <h3>${food.name}</h3>
            <p>Price: ₹${food.price}</p>
            <button onclick="addToCart(${food.id})">
                Add to Cart
            </button>
        `;

        foodContainer.appendChild(foodCard);

    });
}

// Call the function
displayFoodMenu();
// Add Food Items to Cart

function addToCart(foodId) {

    let selectedFood = null;

    // Find the selected food item
    for (let i = 0; i < foodMenu.length; i++) {

        if (foodMenu[i].id === foodId) {
            selectedFood = foodMenu[i];
            break;
        }
    }

    // Check whether the item is already in the cart
    let existingItem = null;

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id === foodId) {
            existingItem = cart[i];
            break;
        }
    }

    if (existingItem !== null) {
        existingItem.quantity++;
    }
    else {
        cart.push({
            id: selectedFood.id,
            name: selectedFood.name,
            price: selectedFood.price,
            quantity: 1
        });
    }
    displayCart();
    alert(selectedFood.name + " added to cart!");

}
// Display Shopping Cart

function displayCart() {

    let cartContainer = document.getElementById("cart");

    // Clear previous cart contents
    cartContainer.innerHTML = "";

    // Display each selected item
    for (let i = 0; i < cart.length; i++) {

        cartContainer.innerHTML += `
            <div data-aos="fade-up">
                <h3>${cart[i].name}</h3>
                <p>Price: ₹${cart[i].price}</p>
                <p>Quantity: ${cart[i].quantity}</p>
                <button onclick="updateQuantity(${cart[i].id}, 1)">+</button>

                <button onclick="updateQuantity(${cart[i].id}, -1)">-</button>

                <p>Item Total: ₹${cart[i].price * cart[i].quantity}</p>

                <button onclick="removeFromCart(${cart[i].id})">
                    Remove
                </button>
            </div>
        `;

    }
    updateBill();
}
// Remove Food Item from Cart

function removeFromCart(foodId) {

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id === foodId) {

            cart.splice(i, 1);
            break;

        }
    }

    displayCart();

}
// Update Food Quantity

function updateQuantity(foodId, change) {

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id === foodId) {

            cart[i].quantity += change;

            // Remove item if quantity becomes zero
            if (cart[i].quantity <= 0) {
                cart.splice(i, 1);
            }

            break;
        }
    }

    displayCart();

}
// Calculate Cart Subtotal

function calculateSubtotal() {

    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {

        subtotal += cart[i].price * cart[i].quantity;

    }

    return subtotal;
}

// Update Bill Details

function updateBill() {

    let subtotal = calculateSubtotal();
    // If cart is empty, reset all bill amounts

    if (cart.length === 0) {

        document.getElementById("subtotal").textContent = 0;
        document.getElementById("gst").textContent = 0;
        document.getElementById("discount").textContent = 0;
        document.getElementById("total").textContent = 0;

        return;
    }

    let gstAmount = calculateGST(subtotal);

    let discountAmount = calculateDiscount(subtotal);

    let finalAmount = subtotal + gstAmount - discountAmount;

    document.getElementById("subtotal").textContent = subtotal;

    document.getElementById("gst").textContent = gstAmount;

    document.getElementById("discount").textContent = discountAmount;

    document.getElementById("total").textContent = finalAmount;

}
// Place Order Function

function confirmOrder() {

    // Check whether cart is empty
    if (cart.length === 0) {
        alert("Your cart is empty! Please add some food.");
        return;
    }

    // Ask for order confirmation
    let choice = confirm("Are you sure you want to place this order?");

    if (choice) {

    let customerName = prompt("Please enter your name:");

    if (customerName !== null && customerName.trim() !== "") {

        alert("Thank you, " + customerName + "! Your order has been placed successfully.");
        cart = [];

        displayCart();

        totalOrders++;
        document.getElementById("orderCount").textContent = totalOrders;

    } else {

        alert("Please enter a valid name.");

    }

    }
    else {
        alert("Your order was cancelled.");
    }

}
// Event Bubbling Demonstration

document.getElementById("parentBox").addEventListener("click", function() {

    alert("Parent Box Clicked!");

});

document.getElementById("childButton").addEventListener("click", function() {

    alert("Child Button Clicked!");

});
// Event Capturing Demonstration

document.getElementById("parentBox").addEventListener("click", function() {

    alert("Parent Box - Capturing Phase!");

}, true);

document.getElementById("childButton").addEventListener("click", function() {

    alert("Child Button - Capturing Phase!");

}, true);
// Remove Event Listener Demonstration

function showClickMessage() {

    alert("Button clicked!");

}

const testButton = document.getElementById("eventButton");

testButton.addEventListener("click", showClickMessage);

// Remove the event listener after 5 seconds
setTimeout(function() {

    testButton.removeEventListener("click", showClickMessage);

    console.log("Click event listener removed!");

}, 5000);
// Typewriter.js Animation
const typewriter = new Typewriter('#typewriter', {
    strings: [
        'Welcome to RGUKT Canteen!',
        'Order Your Favourite Food!',
        'Fresh Food, Happy Campus!',
        'Delicious Food at Affordable Prices!'
    ],
    autoStart: true,
    loop: true,
    delay: 75,
    deleteSpeed: 50
});

// Initialize AOS Animation
AOS.init({
    duration: 1000,
    once: false,
    offset: 100
});

// Initialize Vanilla Tilt
VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
    max: 8,
    speed: 400,
    glare: true,
    "max-glare": 0.2
});