
export type PlayerMark = "X" | "O" | "";
export type Board = PlayerMark[];


export const winScenarios: [number, number, number][] = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
];




export interface FactData {
    text: string;
    number: number;
    found: boolean;
}