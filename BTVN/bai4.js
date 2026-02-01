let nameBook = prompt("Nhập tên sách:");
let borrowerName = prompt("Nhập tên người mượn:");
let likeLevel = prompt("Nhập mức độ yêu thích (1 đến 5):");

likeLevel = Number(likeLevel);

if (likeLevelLevel === 5 ||likeLevelLevel === 4) {
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");

} else if (likeLevel === 3) {
    console.log("Sách này khá ổn, có thể mượn");

} else if (likeLevel === 2 || likeLevel === 1) {
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
}