let nameBook = prompt("Nhập tên sách:");
let bookGenre = prompt("Nhập thể loại sách :");
let currentSituation = prompt("Nhập tình trạng sách:");

genre = genre.toUpperCase();
currentSituation = currentSituation.toUpperCase();

if (bookGenre === "Khoa học" || bookGenre === "Lịch sử") {

    if (currentSituation === "có sẵn") {
        console.log("Sách này có sẵn trong thư viện");

    } else {
        console.log("Sách này đã được mượn");
    }
} else if (genre === "Văn học" || genre === "Truyện") {
    console.log("Sách này có thể đọc giải trí");
}