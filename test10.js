//3. no parameter, has return
funcE();//ทำได้แต่ไม่ควรทำ
console.log(funcF());//ทำได้แต่ไม่ควรทำ

function funcE(){
    console.log("Hello from funcE");
    return 100;
}

function funcF(){
    let x = 200;
    return x*2;
}

funcE(); //ทำได้แต่ไม่ควรทำ เพราะมีค่าที่ return ส่งกลับมา
funcF(); ///ทำได้แต่ไม่ควรทำ เพราะมีค่าที่ return ส่งกลับมา