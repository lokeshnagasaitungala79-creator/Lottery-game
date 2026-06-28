const pickNumberBtn = document.getElementById("pickNumberBtn");
const resultBtn = document.getElementById("result")
const lotterysheetcontainer = document.getElementById("lotterysheetcontainer");
const tick = new Audio("tap.wav");
const completedSound = new Audio("completed.wav");
const Gifts = [
    " ₹100 cash",
    "Toy car",
    "chocolate box",
    "₹500 cash",
    "smartphone cover",
    "book",
    "headphones",
    "₹50 cash",
    "gift voucher",
    "watch",
    "Teddy Bear",
    "Bluetooth Speaker",
    "Movie Ticket",
    "₹200 Cash",
    "Puzzle Game",
    "Perfume",
    "Sunglasses",
    "₹1000 Cash",
    "Board Game",
    "Fitness Band",
    "Digital Clock",
    "Lamp",
    "Shopping Voucher",
    "Laptop Bag",
    "Wireless Mouse",
    "Travel Mug",
    "Notebook Set",
    "Gaming Mousepad",
    "₹250 Cash",
    "Keychain",
    "Water Bottle",
    "Portable Charger",
    "Desk Organizer",
    "Cooking Set",
    "Action Figure",
    "₹300 Cash",
    "Travel Pillow",
    "Mini Backpack",
    "Personalized Mug",
    "Gaming Controller",
    "Camera Strap",
    "Toy Robot",
    "₹750 Cash",
    "Sports Equipment",
    "Pen Set",
    "Bluetooth Earbuds",
    "Digital Photo Frame",
    "Wallet",
    "Backpack",
    "Gift Hamper",
]
console.log(Gifts);
pickNumberBtn.addEventListener("click", function () {
    for(let i = 1; i <= 50; i++){
    document.getElementById(i).classList.remove("winningBox");
}
    resultBtn.textContent = "please wait...";
    // setTimeout(function (){
    //     let randomNum = Math.random() * 50;
    //     let drawNumber = Math.floor(randomNum) + 1;
    //     const gift = Gifts[drawNumber - 1];
    //     console.log(gift);
    //     resultBtn.textContent = `You got number ${drawNumber} and won ${gift}`
    //     document.getElementById(drawNumber).classList.add("winningBox");
    // }, 5000);
    let secondscount = 0;
    const intervalid = setInterval(function (){
        tick.currentTime = 0;
        tick.play();
        secondscount = secondscount+1;
        const randomBox = Math.floor(Math.random() * 50) + 1;
        console.log(randomBox);
        for (let i = 1;i<=50;i++) {
            if (i === randomBox){
                document.getElementById(i).classList.add
                ("HighlightedBox");
            }else{
                document.getElementById(i).classList.remove
                ("HighlightedBox");
            }
        }
        if (secondscount === 5){
            clearInterval(intervalid);
            let randomNum = Math.random() * 50;
            let drawNumber = Math.floor(randomNum) + 1;
            const gift = Gifts[drawNumber - 1];
            console.log(gift);
            document.getElementById(randomBox).classList.remove("HighlightedBox");
            resultBtn.textContent = `You got number ${drawNumber} and won ${gift}`
            document.getElementById(drawNumber).classList.add
            ("winningBox");
            completedSound.currentTime = 0;
            completedSound.play();
        } 
        

    },1000);
});


Gifts.forEach(function(value, i) {
    const boxElement = `
        <div class="box" id="${i + 1}">
            ${i + 1}: ${value}
        </div>
    `;
    lotterysheetcontainer.insertAdjacentHTML("beforeend", boxElement);
});