enum user {
    name = "Ali Habib",
    age = 22,
    city = "Karachi"
}
console.log("abc")
console.log(user.name);


let users:string = "Ayaan star string";

let SKU:any = 1234567890;

console.log(SKU);

let arr:[string, number, boolean] = ["Ayaan", 1234567890, true];
console.log(arr);


let kuchbhi:unknown;
kuchbhi = "lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.";
console.log(kuchbhi);

function add(a:number, b:number):number {
    console.log("The sum of a and b is:", a + b);
    return a + b;
}
add(5, 10);

function notReturner ():void {
    console.log("This function does not return anything. because its return type is void.");
}
notReturner();

interface bottle {
    brand:string
    ml:number
    quantity:number
}

let water:bottle = {
    brand: "Nestle",
    ml: 500,
    quantity: 1
}
console.log(water);


interface localBottel extends bottle {
    price:number
    size:string
    quaility:string
}

let localWater:localBottel = {
    brand: "Aquafina",
    ml: 1000,
    quantity: 2,
    price: 150,
    size: "Large",
    quaility: "Good"
}
console.log(localWater);

let type: string | number | boolean | null | undefined | symbol | bigint | object | any;


let abc: typeof type ="union types"

    console.log(abc);

    class bottelBrand{
   public name: string
            constructor( name: string){
                this.name = name
   

            }


    }
    let b1 = new bottelBrand("Aqufafina")
    let b2 = new bottelBrand("Dubai Water")
    let b3 = new bottelBrand("Avacado Water")

    console.log("class constructor b1 " + b1.name)
    console.log("class constructor b2 " + b2.name)
    console.log("class constructor b3 " + b3.name)
    