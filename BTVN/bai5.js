let nameBook = prompt("Nhập tên sách");
let statusBook = prompt("Nhập trạng thái sách (có sẵn hay đã mượn)");
let year = Number(prompt("Nhập năm xuất bản    "));

statusBook = statusBook.trim().toLowerCase();

let nowYear = new Date().getFullYear();
let numberYear  = nowYear - year;


if (statusBook !== "có sẵn" && statusBook !== "đã mượn") {
    console.log("ERROR: Status must be 'co san' or 'da muon'");
}
else {
    if (statusBook === "có sẵn" && numberYear <= 5) {
        console.log("Sách này mới và có sẵn để mượn");
    } 
    
    else if (statusBook === "đã mượn" && numberYear <= 10) {
        console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
    }

    else if (statusBook === "đã mượn" && numberYear > 10) {
        console.log("Sách này đã mượn và khá cũ");

    }
    else if (statusBook === "có sẵn" && numberYear > 5) {
        console.log("Sách này có sẵn nhưng đã lâu năm");
    }
}
