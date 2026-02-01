let nameBook = prompt("Nhập tên sách");
let authorName = prompt("Nhập tên tác giả");
let year = prompt ("Nhập năm xuất bản");

console.log("Tên sách: " + " "+ nameBook);
console.log("Tên tác giả: " + " " + authorName ); 

if (year == 2026){
    console.log("Đây là sách mới!");

}else if (2021<year<2026){
    console.log("Sách khá mới ");
    
}else { 
    console.log("Sách đã cũ");
}
