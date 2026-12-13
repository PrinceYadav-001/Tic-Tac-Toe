function GameBoard() {
    let board = [];
    let cnt1 = [];  //[r1, r2, r3, c1, c2, c3, d1, d2]
    let cnt2 = [];

    for (let i = 0; i < 8; i++) {
        cnt1[i] = 0;
        cnt2[i] = 0;
    }

    for (let i = 0; i < 3; i++) {
        board[i] = []
        for (let j = 0; j < 3; j++) {
            board[i][j] = Cell();
        }
    }

    //returns false if cell is occupied, true otherwise
    const putMark = (iloc, player) => {
        if (iloc > 8 || iloc < 0) {
            throw Error(`Invalid iloc = ${iloc}`);
        }

        let r = Math.trunc(iloc / 3);
        let c = iloc % 3;
        const cell = board[r][c];

        if (cell.isEmpty()) {
            cell.setVal(player.num);
            let arr = (player.num == 1)? cnt1 : cnt2;

            arr[r]++;
            arr[3 + c]++;

            if (r == c)
                arr[6]++;

            if (r+c == 2)
                arr[7]++;

        }
        else {
            return false;
        }

        return true;
    };

    const getBoard = () => {
        let simpleBoard = [];
        for (let i = 0; i < 3; i++) {
            simpleBoard[i] = [];
            for (let j = 0; j < 3; j++) {
                simpleBoard[i][j] = (board[i][j]).getVal();
            }
        }

        return simpleBoard;
    }

    return {getBoard, putMark, cnt1, cnt2};
}

//0: empty
function Cell() {
    let value = 0;
    let _isEmpty = true;

    const setVal = (val) => {
        _isEmpty = false;
        value = val;
    }

    const getVal = () => {
        return value;
    }

    const isEmpty = () => {
        return _isEmpty;
    }

    return {setVal, getVal, isEmpty};
}

function Player(playerName, number) {
    let name = playerName;
    let num = number;

    return {name, num};
}

function GameManager(
    name1 = "player1",
    name2 = "player2")
{
    let winner = null;

    let p1 = Player(name1, 1);
    let p2 = Player(name2, 2);

    let activePlayer = p1;
    let boardObj = GameBoard();

    const switchPlayer = () => {
        activePlayer = activePlayer == p1? p2 : p1;
    };

    const playRound = (iloc) => {
        let success = boardObj.putMark(iloc, activePlayer);
        if (!success) {
            console.log("You can't play there");
            return;
        }

        if (checkForWinner(boardObj))
            return;
        
        console.log(activePlayer.name + " played a move!!");
        winner = checkForWinner(boardObj);

        switchPlayer();
    };

    const checkForWinner = () => {
        if (winner)
            return winner;

        let cnt1 = boardObj.cnt1;
        let cnt2 = boardObj.cnt2;

        let totalcnt = 0;
        for (let i = 0; i < 8; i++) {
            if (cnt1[i] == 3) {
                winner = p1.name;
                return p1.name;
            }

            if (cnt2[i] == 3) {
                winner = p2.name;
                return p2.name;
            }
            totalcnt += cnt1[i] + cnt2[i];
        }

        if (totalcnt / 8 == 3)
            return "draw";
        return null;
    }

    const reset = () => {
        winner = null;
        activePlayer = p1;
        boardObj = GameBoard();
    }

    const getBoard = () => {
        return boardObj.getBoard();
    };

    return {getBoard, switchPlayer, playRound, reset, checkForWinner};

}


function WebDisplay(gameManager) {
    const container = document.querySelector(".board");
    const winnerDiv = document.querySelector(".winner");
    let gameOver = false;

    let cellArr = []
    
    //creating the grid
    container.innerText = "";
    for (let i = 0; i < 3; i++) {
        cellArr[i] = [];
        for (let j = 0; j < 3; j++) {
            const cell = document.createElement("button");
            cell.classList.add("cell");
            cell.dataset.i = i;
            cell.dataset.j = j;
            cellArr[i][j] = cell;
            container.appendChild(cell);
        }
    }

    function UpdateDisplay() {
        let board = gameManager.getBoard();

        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (board[i][j] == 1)
                    cellArr[i][j].innerText = "X";
                else if (board[i][j] == 2)
                    cellArr[i][j].innerText = "O";
                else
                    cellArr[i][j].innerText = "";

            }
        }
    }


    //add eventlisteners
    container.addEventListener("click", (e) => {
        if (e.target.dataset.i + 1)
            handleClick(e);
    });


    function handleClick(e) {
        if (gameOver) {
            reset();
        }

        let cell = e.target;
        let i = +cell.dataset.i;
        let j = +cell.dataset.j;
        console.log(`you clicked cell : (${i}, ${j})`)

        gameManager.playRound(3*i + j);
        UpdateDisplay();

        let winner = gameManager.checkForWinner();

        if (winner == "draw") {
            winnerDiv.innerText = `It's a Draw`;
            gameOver = true;
        }
        else if (winner) {
            winnerDiv.innerText = `${winner} Won !`;
            gameOver = true;
        }
    }

    function reset() {
        gameManager.reset();
        UpdateDisplay();
        winnerDiv.innerText = "";
        gameOver = false;
    }
}

function game() {
    const manager = GameManager("X", "O");
    WebDisplay(manager);
}

function TestFunction() {
    manager.playRound(0);
    manager.playRound(8);
    manager.playRound(2);
    manager.playRound(6);
    manager.playRound(3);
    manager.playRound(5);
    manager.playRound(7);
    manager.playRound(1);
    manager.playRound(4);
}


game();