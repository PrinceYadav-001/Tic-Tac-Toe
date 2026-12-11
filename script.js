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
            throw Error("Invalid iloc");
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
            return false;
        }

        console.log(activePlayer.name + " played a move!!");

        let winner = checkForWinner(boardObj);

        if (winner) {
            console.log(activePlayer.name + " wins!!");
        }

        switchPlayer();
        return true;
    };

    const checkForWinner = (gameBoard) => {
        let cnt1 = gameBoard.cnt1;
        let cnt2 = gameBoard.cnt2;
        for (let i = 0; i < 8; i++) {
                if (cnt1[i] == 3)
                    return 1;

                if (cnt2[i] == 3)
                    return 2;
        }

        return null;
    }

    const reset = () => {
        activePlayer = p1;
        boardObj = GameBoard();
    }

    const getBoard = () => {
        return boardObj.getBoard();
    };

    return {getBoard, switchPlayer, playRound, reset};

}

const manager = GameManager("A", "B");


function TestFunction() {
    manager.playRound(0);
    manager.playRound(4);
    manager.playRound(6);
}