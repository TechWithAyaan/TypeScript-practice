var user;
(function (user) {
    user["name"] = "Ali Habib";
    user[user["age"] = 22] = "age";
    user["city"] = "Karachi";
})(user || (user = {}));
console.log("abc");
console.log(user.name);
var users = "Ayaan star string";
var SKU = 1234567890;
console.log(SKU);
var arr = ["Ayaan", 1234567890, true];
console.log(arr);
var kuchbhi;
kuchbhi = "lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.";
console.log(kuchbhi);
function add(a, b) {
    console.log("The sum of a and b is:", a + b);
    return a + b;
}
add(5, 10);
function notReturner() {
    console.log("This function does not return anything. because its return type is void.");
}
notReturner();
var water = {
    brand: "Nestle",
    ml: 500,
    quantity: 1
};
console.log(water);
var localWater = {
    brand: "Aquafina",
    ml: 1000,
    quantity: 2,
    price: 150,
    size: "Large",
    quaility: "Good"
};
console.log(localWater);
var type;
var abc = "union types";
console.log(abc);
var bottelBrand = /** @class */ (function () {
    function bottelBrand(name) {
        this.name = name;
    }
    return bottelBrand;
}());
var b1 = new bottelBrand("Aqufafina");
var b2 = new bottelBrand("Dubai Water");
var b3 = new bottelBrand("Avacado Water");
console.log("class constructor b1 " + b1.name);
console.log("class constructor b2 " + b2.name);
console.log("class constructor b3 " + b3.name);
