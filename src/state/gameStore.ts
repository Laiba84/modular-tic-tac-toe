import type { PlayerMark } from "../types";

interface GameState {
    board: PlayerMark[];
    turnO: boolean;
    winner: PlayerMark | "draw" | null;
    listeners: (() => void)[];
}

let state: GameState = {
    board: Array(9).fill(""),
    turnO: true,
    winner: null,
    listeners: [],
};

export const getState = (): GameState => state;

export const setState = (newState: Partial<GameState>) => {
    state = { ...state, ...newState };
    state.listeners.forEach((listener) => listener());
};

export const subscribe = (listener: () => void) => {
    state.listeners.push(listener);
    return () => {
        state.listeners = state.listeners.filter((l) => l !== listener);
    };
};

export const resetGame = () => {
    state = {
        board: Array(9).fill(""),
        turnO: true,
        winner: null,
        listeners: [...state.listeners],
    };
    state.listeners.forEach((listener) => listener());

};
