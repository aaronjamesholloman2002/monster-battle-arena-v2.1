import { useNavigate } from "react-router-dom";
import { getPlayer } from "../store/GameStore";
import { useEffect, useState } from "react";
import { MonsterDatabase } from "../core/databases/MonsterDatabase";
import { PathSystem, rollPathwayEvent, type PathwayChoice, type PathwayNode } from "../systems/PathSystem";
import { Outcome } from "../core/enums/Outcome";
import type { BattleMonster } from "../core/batttle/BattleMonster";
import { DividerHorizontalIcon } from "@radix-ui/react-icons";
import type { Item } from "../core/entities/Item";
import { itemsDatabase } from "../core/databases/ItemDatabase";
import { ItemsFactory } from "../core/managers/ItemsFactory";
import type { Player } from "../core/entities/Player";

export function AdventureScreen() {

    const player = getPlayer();
    const navigate = useNavigate();
    const [item, setItem] = useState<Item | null>(null);
    const [isDisabled] = useState<boolean>(false);
    const [currentNode, setCurrentNode] = useState<PathwayNode | null>(null);
    const [enemy, setEnemy] = useState<BattleMonster | null>(null);
    const [enemies, setEnemies] = useState<BattleMonster[]>([]);
    const [outcome, setOutcome] = useState<Outcome | null>(null);

    useEffect(() => {

        if (!player) {
            navigate("/");
        }

        const node = PathSystem.generateNode();

        setCurrentNode(node);

    }, [player, navigate]);

    const generateRandomItem = (): Item => {
        const itemKeys = Object.keys(itemsDatabase) as Array<keyof typeof itemsDatabase>;
        const randomKey = itemKeys[Math.floor(Math.random() * itemKeys.length)];

        // Pass the key into your item factory
        return ItemsFactory.createItem(randomKey);
    };

    function obtainItem(currentItems: Item[], itemID: keyof typeof itemsDatabase, amount = 1): Item[] {

        const newItem = ItemsFactory.createItem(itemID, amount);

        // 2. If it is NOT stackable, append it directly as a new slot
        if (!newItem.stackable) {
            return [...currentItems, newItem];
        }

        let remainingToAdd = newItem.quantity;
        const maxStack = typeof newItem.maxStack === "number" ? newItem.maxStack : Infinity;

        const updatedItems = currentItems.map((existing) => {
            if (existing.id === newItem.id && existing.quantity < maxStack && remainingToAdd > 0) {
                const spaceLeft = maxStack - existing.quantity;
                const amountToAdd = Math.min(spaceLeft, remainingToAdd);
                remainingToAdd -= amountToAdd;
                return { ...existing, quantity: existing.quantity + amountToAdd };
            }
            return existing;
        });

        while (remainingToAdd > 0) {
            const stackAmount = Math.min(remainingToAdd, maxStack);
            updatedItems.push({ ...newItem, quantity: stackAmount });
            remainingToAdd -= stackAmount;
        }

        // currentItems.push()
        // obtainItem(updatedItems, newItem.id);

        return updatedItems;
    }


    const resolveOutcome = (outcome: Outcome) => {

        switch (outcome) {

            case Outcome.ITEM_APPEAR:
                // Generate item
                const rolledItem = generateRandomItem();

                setItem(rolledItem);

                if (player) {
                    player.items = obtainItem(
                        player.items,
                        rolledItem.id as keyof typeof itemsDatabase,
                        1
                    );
                }

                break;

            case Outcome.STATUS_EFFECT:
                // Select random monster
                // Apply status
                break;

            case Outcome.STAT_REDUCTION:
                // Select random monster
                // Select random stat
                // Reduce stat
                break;

            case Outcome.ENEMY_APPEAR:
                // Start battle
                break;
        }
    };



    const handlePathChoice = (path: PathwayChoice) => {

        console.log("Player selected:", path.label);

        const result = rollPathwayEvent();

        setOutcome(result);

        resolveOutcome(result);

        console.log("Pathway outcome:", result);
    };

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center">
            <h1 className="text-6xl text-white font-black p-2 m-2">Andventure Mode</h1>

            <div className="p-2 m-2 text-white font-bold text-lg bg-slate-700 rounded-xl">

                {outcome === Outcome.ITEM_APPEAR && item?.itemIcon && (
                    <div className="flex flex-col items-center my-2">
                        <div className="pb-3 mb-3">Item Appears</div>
                        <img
                            src={item.itemIcon || null}
                            alt={item.name}
                            className="w-16 h-16 object-contain"
                        />
                        <span className="text-white text-sm mt-1">{item.name}</span>
                    </div>)}

                {outcome === Outcome.STATUS_EFFECT && (<div className="flex flex-col items-center my-2">
                    <div className="">Status Effect Occurred</div>
                </div>)}

                {outcome === Outcome.STAT_REDUCTION && (<div className="flex flex-col items-center my-2">
                    <div className="">Stat Reduction Applied</div>
                </div>)}

                {outcome === Outcome.ENEMY_APPEAR && (<div className="flex flex-col items-center my-2">
                    <div className="">Enemy Appears</div>
                </div>)}

            </div>

            <img src="" alt="" />

            {currentNode && (
                <div>
                    <button
                        className="bg-red-500 p-2 m-2 rounded-4xl text-white"
                        onClick={() => handlePathChoice(currentNode.leftPath)}
                    >
                        {"<-- " + currentNode.leftPath.label}
                    </button>

                    <button
                        className="bg-emerald-500 p-2 m-2 rounded-4xl text-white"
                        onClick={() => handlePathChoice(currentNode.leftPath)}
                    >
                        {" ^ " + currentNode.middlePath.label}
                    </button>

                    <button
                        className="bg-blue-500 p-2 m-2 rounded-4xl text-white"
                        onClick={() => handlePathChoice(currentNode.rightPath)}
                    >
                        {currentNode.rightPath.label + " -->"}
                    </button>
                </div>
            )}

            <span>
                <button
                    className="p-2 m-2 rounded-l-2xl bg-blue-500 hover:bg-blue-300 border-white border-4"
                    onClick={() => { alert("Search was clicked") }}
                >

                    Search

                </button>
                <button
                    className={`p-2 m-2 bg-lime-400 hover:bg-lime-200 border-white border-4`}
                    onClick={() => alert("Heal was clicked")}
                >
                    Heal Team
                </button>

                <button
                    disabled={isDisabled}
                    className={`p-2 m-2 rounded-r-2xl border-white border-4 ${isDisabled ? "bg-amber-900 hover:bg-amber-950" : "bg-amber-400 hover:bg-amber-200"}`}
                    onClick={() => { alert("Battle was clicked"), navigate("/battle-event") }}
                >
                    Battle
                </button>
            </span>

            <button
                className="text-white text-2xl p-2 m-2"
                onClick={() => navigate(-1)}
            >
                Back
            </button>

        </div>
    );

}
