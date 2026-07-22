
let gameStatus = document.getElementById("gameStatus");
let btns = document.querySelectorAll(".play-btn");

let clickis = 0;
let player = "";
let canPlay = true;

let tableOne = [0, 0, 0, 0, 0, 0, 0, 0, 0];
let tableTwo = [0, 0, 0, 0, 0, 0, 0, 0, 0];

gameStatus.textContent = "Player 1 Turn (X)";
player = "Player 1";

btns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        if (canPlay) {
            if (player === "Player 1") {
                click(btn, "X", index, player, tableOne);
                if (checkTable(tableOne)) {
                    canPlay = false;
                    gameStatus.textContent = `${player} Win ! The Game Will Start Soon.`;
                    timer()
                } else {
                    player = "Player 2";
                    gameStatus.textContent = "Player 2 Turn (O)";
                }
            } else {
                click(btn, "O", index, player, tableTwo);
                if (checkTable(tableTwo)) {
                    canPlay = false;
                    gameStatus.textContent = `${player} Win ! The Game Will Start Soon.`;
                    timer()
                } else {
                    player = "Player 1";
                    gameStatus.textContent = "Player 1 Turn (X)";
                }
            }
            if (clickis == 9) {
                canPlay = false;
                gameStatus.textContent = "Draw , The Game Will Start Soon";
                timer();
            }
        }
    });
});

function click(btn, mark, id, pl, tb) {
    if (btn.textContent === "") {
        btn.textContent = mark;
        tb[id] = 1;
        clickis++;
    } else {
        alert("Button is already pressed, Choose other !");
    }
}

let checkTable = (table) => {
    if (table[0] == 1 && table[1] == 1 && table[2] == 1 ||
        table[3] == 1 && table[4] == 1 && table[5] == 1 ||
        table[6] == 1 && table[7] == 1 && table[8] == 1 ||
        table[0] == 1 && table[3] == 1 && table[6] == 1 ||
        table[1] == 1 && table[4] == 1 && table[7] == 1 ||
        table[2] == 1 && table[5] == 1 && table[8] == 1 ||
        table[0] == 1 && table[4] == 1 && table[8] == 1 ||
        table[2] == 1 && table[4] == 1 && table[6] == 1) {
        return true;
    } else {
        return false;
    }
}

function timer() {
    setTimeout(() => {
        location.reload();
    }, 3000);
}