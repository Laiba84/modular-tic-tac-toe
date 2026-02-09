
import { winScenarios, type PlayerMark } from "../types";
import { getState, setState, resetGame, subscribe } from "../state/gameStore";

export const initializeGameBoard = (rootElement: HTMLElement): void => {
    const msgContainer = document.createElement("div");
    msgContainer.className = "msg-container hide";

    const msg = document.createElement("p");
    msg.id = "msg";
    msg.textContent = "Winner";

    const newGameBtn = document.createElement("button");
    newGameBtn.id = "new-btn";
    newGameBtn.textContent = "New Game";

    msgContainer.appendChild(msg);
    msgContainer.appendChild(newGameBtn);

    const main = document.createElement("main");
    const title = document.createElement("h1");
    title.textContent = "Tic Tac Toe";

    const container = document.createElement("div");
    container.className = "container";

    const gameDiv = document.createElement("div");
    gameDiv.className = "game";

    const boxes: HTMLButtonElement[] = [];
    for (let i = 0; i < 9; i++) {
        const box = document.createElement("button");
        box.className = "box";
        gameDiv.appendChild(box);
        boxes.push(box);
    }

    container.appendChild(gameDiv);

    const resetBtn = document.createElement("button");
    resetBtn.id = "reset-btn";
    resetBtn.textContent = "Reset Game";

    main.appendChild(title);
    main.appendChild(container);
    main.appendChild(resetBtn);

    rootElement.appendChild(msgContainer);
    rootElement.appendChild(main);

    const showWinner = (winner: PlayerMark | "draw") => {
        msg.innerText = winner === "draw" ? "It's a Draw!" : `Congratulations! Winner is ${winner}`;
        msgContainer.classList.remove("hide");
        boxes.forEach(b => b.disabled = true);
        setState({ winner });
    };

    const checkWinner = () => {
        const { board } = getState();
        for (const pattern of winScenarios) {
            const [a, b, c] = pattern;
            if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
                showWinner(board[a]);
                return;
            }
        }
        if (getState().board.every(cell => cell !== "")) {
            showWinner("draw");
        }
    };

    boxes.forEach((box, index) => {
        box.addEventListener("click", () => {
            const state = getState();
            if (state.board[index] !== "" || state.winner) return;

            const mark: PlayerMark = state.turnO ? "O" : "X";
            const newBoard = [...state.board];
            newBoard[index] = mark;

            setState({ board: newBoard, turnO: !state.turnO });
            checkWinner();
        });
    });

    newGameBtn.addEventListener("click", () => {
        resetGame();
        msgContainer.classList.add("hide");
    });
    resetBtn.addEventListener("click", () => {
        resetGame();
        msgContainer.classList.add("hide");
    });

    subscribe(() => {
        const { board } = getState();
        board.forEach((mark, i) => {
            boxes[i].innerText = mark;
            boxes[i].disabled = mark !== "";
        });
    });
};
