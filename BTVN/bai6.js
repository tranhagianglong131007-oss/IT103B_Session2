let nameBook = prompt("Nhập tên sách:");
let borrowerName = prompt("Nhập tên người mượn:");
let statusBook = prompt("Nhập tình trạng sách (có sẵn, đã mượn, không có sẵn):");
let dateBorrow = prompt("Nhập số ngày mượn:");
let cardLibrary = prompt("Bạn có thẻ thư viện không? (có / không):");

dateBorrow = Number(dateBorrow);
statusBook = statusBook.toLowerCase();
cardLibrary = cardLibrary.toLowerCase();

if (currentSituation === "có sẵn" && cardLibrary === "có") {
    console.log("Chúc mừng, bạn có thể mượn sách này");

} else if (statusBook === "đã mượn" && dateBorrow < 30) {
    if (cardLibrary === "có") {
        console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");

    } else {
        console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");

    }
} else if (statusBook === "không có sẵn") {
    console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");

} else {
    console.log("Thông tin không hợp lệ, vui lòng nhập lại");
}