function GameBoard() {
    let board = [];
    let cnt1 = [];  //[r1, r2, r3, c1, c2, c3, d1, d2]
    let cnt2 = [];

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

        let r = iloc / 3;
        let c = iloc % 3;
        const cell = board[r][c];

        if (cell.isEmpty()) {
            cell.setVal(player.num);
            let arr = player.num == 1? cnt1 : cnt2;

            arr[r]++;
            arr[3 + c]++;

            if (r == c)
                arr[7]++;

            if (r+c == 2)
                arr[8]++;

        }
        else {
            return false;
        }

        return true;
    };

    return {board, putMark, cnt1, cnt2};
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

function Player(playerName, num, token) {
    const name = playerName;
    const num = num;
    const token = token;

    return {name, num, token};
}

function GameManager(
    name1 = "player1",
    name2 = "player2",
    token1 = "X",
    token2 = "O")
{

    if (token1 == token2) {
        token1 = "X";
        token2 = "O";
    }

    let p1 = Player(name1, token1);
    let p2 = Player(name2, token2);

    let activePlayer = p1;
    let board = GameBoard();

    const switchPlayer = () => {
        activePlayer = activePlayer == p1? p2 : p1;
    };

    const playRound = (iloc) => {
        let success = board.putMark(iloc, activePlayer);
        if (!success)
            return false;

        
        let winner = checkForWinner(board.board);

        if (winner) {

        }

        
        switchPlayer();
        return true;
    };

    const checkForWinner = (gameBoard) {
        let cnt0 = [];
        let cnt1 = [];
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {

            }
        }
    }

}