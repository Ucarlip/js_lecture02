//Call back function
//การส่งค่าฟังก์ชั่นซึ่งเรียกว่า argument ไปให้กับ parameter ของฟังก์ชั่น เเล้วไปเรียกใช่ในตัวฟังก์ชั่นที่ส่งไปให้

function funcA(a, b) {
  console.log(a);
  console.log(b);
}
funcA(10, 20);
//------------

function funcC() {
  console.log("Good Evening...");
}

function funcB(x, y) {
  console.log(x);
}
funcB(555, function () {
  console.log("Hello...");
});
funcB(999, () => console.log("Good Morning..."));
funcB(111, funcC);
