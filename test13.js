//Expression Functions
//1.Named function expression(เขาไม่ค่อยใช้กัน)
let aa = function showHi(){
    console.log("HI...");
}
const bb = function showHey(){
    console.log("Hey...");
}
//2.Anonymous function expression
let cc = function(xx){
    console.log("Hello...",xx);
}

let dd = function(){
    return "Good Morning...";
}

//การใช้งานฟังก์ชั่นที่เก็บตัวเเปร จะต้องใช้งานผ่านตัวเเปร
//โดยเขียนเหมือนการเรียกใช้งานฟังก์ชั่น
aa();
bb();
cc("Sombat");
console.log(dd());
dd=555
console.log(dd);