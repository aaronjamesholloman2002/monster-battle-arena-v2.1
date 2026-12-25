import type { Player } from "../core/entities/Player";

let currentPlayer: Player | null = null;
const listeners = new Set<() => void>();

function notify() {
    listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function setPlayer(player: Player) {
    currentPlayer = player;
}

export function getPlayer(): Player | null {
    return currentPlayer;
}

export function updatePlayer(updater: (prev: Player) => Player) {
    if (!currentPlayer) return;
    // Creating a new object reference tells React to re-render
    currentPlayer = updater(currentPlayer);
    notify();
}