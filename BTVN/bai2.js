let book = prompt("Nhập tên sách");
let number = prompt("Nhập số lượng sách trong thư viện");

if (number < 10) {
    console.log("Thư viện có ít sách");

}else if(10 < number && number< 20){
    console.log("Thư viện có số lượng sách vừa đủ");  

}else if (number > 20){
    console.log("Thư viện có nhiều sách");
    
}