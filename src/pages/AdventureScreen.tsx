import { useNavigate } from "react-router-dom";
import { getPlayer, setPlayer } from "../store/GameStore";
import { useEffect, useState } from "react";
import {
	PathSystem,
	rollPathwayEvent,
	type PathwayChoice,
	type PathwayNode,
} from "../systems/PathSystem";
import { Outcome } from "../core/enums/Outcome";
import type { BattleMonster } from "../core/batttle/BattleMonster";
import type { InventoryItem, Item } from "../core/entities/Item";
import { itemsDatabase } from "../core/databases/ItemDatabase";
import { ItemsFactory } from "../core/managers/ItemsFactory";

const generateRandomItem = (): Item => {
	const itemKeys = Object.keys(itemsDatabase) as Array<
		keyof typeof itemsDatabase
	>;

	// const healItemKeys = Object.keys(healingItemsDatabase) as Array<
	// 	keyof typeof healingItemsDatabase
	// >;

	const randomKey = itemKeys[Math.floor(Math.random() * itemKeys.length)];
	// const randKey = healItemKeys[Math.floor(Math.random() * healItemKeys.length)];

	const item = ItemsFactory.createItem(randomKey);
	// const healItem = ItemsFactory.createHealItem(randKey);

	// Pass the key into your item factory
	return item;
};

// function acquireItem(lootItems: Item[], newItem: Item): Item[] {
// 	// Non-stackable: just add it to the end
// 	const isStackable = newItem?.stackable;

// 	const currentLoot = Array.isArray(lootItems) ? lootItems : [];

// 	if (!newItem) {
// 		console.warn("Attempted to acquire a null item");
// 		return currentLoot;
// 	}

// 	if (isStackable) {
// 		return [...lootItems, newItem];
// 	}

// 	// Stackable: check if the player already has this item
// 	const existingIndex = lootItems.findIndex((item) => item.id === newItem.id);

// 	if (existingIndex !== -1) {
// 		// Already exists: increase its quantity
// 		return lootItems.map((item, index) =>
// 			index === existingIndex ?
// 				{ ...item, quantity: (item.quantity ?? 1) + (newItem.quantity ?? 1) }
// 			:	item
// 		);
// 	}

// 	// Stackable, but player doesn't have one yet: add it as a new slot
// 	return [...lootItems, newItem];
// }

export function AdventureScreen() {
	const player = getPlayer();
	const navigate = useNavigate();
	const [item, setItem] = useState<Item>();
	// const [healItem, setHealItem] = useState<HealItem | undefined>(null);
	const [inventoryItem, setInventoryItem] = useState<InventoryItem>();
	const [isDisabled] = useState<boolean>(false);
	const [currentNode, setCurrentNode] = useState<PathwayNode | null>(null);
	const [lootItems, setLootItems] = useState<Item[]>([]);
	const [enemy, setEnemy] = useState<BattleMonster | null>(null);
	const [enemies, setEnemies] = useState<BattleMonster[]>([]);
	const [outcome, setOutcome] = useState<Outcome | null>(null);

	// entries = Object(entries)

	function obtainItem(rolledItem: Item, amount: number) {
		if (!player) return;

		// 1. Update local screen state so the UI displays the new item icon
		setItem(rolledItem);

		// 2. Check if the player already holds a stackable copy of this item
		const existingIndex = player.items.findIndex(
			(invItem) => invItem.name === rolledItem.name && invItem.stackable
		);

		let updatedItems: Item[];

		if (existingIndex !== -1) {
			// Stack onto the existing item up to maxStack
			updatedItems = player.items.map((invItem, index) => {
				if (index === existingIndex) {
					const currentQty = invItem.quantity ?? 1;
					const max = invItem.maxStack ?? 99;
					return {
						...invItem,
						quantity: Math.min(currentQty + amount, max),
					};
				}
				return invItem;
			});
		} else {
			// Add as a new slot with the requested starting amount
			updatedItems = [
				...player.items,
				{
					...rolledItem,
					quantity: rolledItem.stackable ? amount : 1,
				},
			];
		}

		// 3. Save the clean, immutable array to your GameStore
		setPlayer({
			...player,
			items: updatedItems,
		});
	}

	useEffect(() => {
		if (!player) {
			navigate("/");
			return;
		}

		// if (item) {
		// 	setLootItems((prevItems) => {
		// 		const updated = obtainItem(prevItems, item.id);
		// 		return updated;
		// 	});
		// }

		const node = PathSystem.generateNode();
		setCurrentNode(node);
	}, [player, navigate]);

	const resolveOutcome = (rolledOutcome: Outcome) => {
		switch (rolledOutcome) {
			case Outcome.ITEM_APPEAR:
				// Generate item
				const rolledItem = generateRandomItem();
				obtainItem(rolledItem, 1);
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
		<div className='min-h-screen bg-slate-900 flex flex-col justify-center items-center'>
			<h1 className='text-6xl text-white font-black p-2 m-2'>Adventure Mode</h1>

			<div className='p-2 m-2 text-white font-bold text-lg bg-slate-700 rounded-xl'>
				{outcome === Outcome.ITEM_APPEAR && item?.itemIcon && (
					<div className='flex flex-col items-center my-2'>
						<div className='pb-3 mb-3'>Item Appears</div>
						<img
							src={item.itemIcon || undefined}
							alt={item.name}
							className='w-16 h-16 object-contain'
						/>
						<span className='text-white text-sm mt-1'>{item.name}</span>
					</div>
				)}

				{outcome === Outcome.STATUS_EFFECT && (
					<div className='flex flex-col items-center my-2'>
						<div className=''>Status Effect Occurred</div>
					</div>
				)}

				{outcome === Outcome.STAT_REDUCTION && (
					<div className='flex flex-col items-center my-2'>
						<div className=''>Stat Reduction Applied</div>
					</div>
				)}

				{outcome === Outcome.ENEMY_APPEAR && (
					<div className='flex flex-col items-center my-2'>
						<div className=''>Enemy Appears</div>
					</div>
				)}
			</div>

			{currentNode && (
				<div>
					<button
						className='bg-red-500 p-2 m-2 rounded-4xl text-white'
						onClick={() => {
							handlePathChoice(currentNode.leftPath);
							console.log(
								"Updated Items:",
								player?.items.map((item) => item.name)
							);
							console.log("Item Obtained:", item);
						}}>
						{"<-- " + currentNode.leftPath.label}
					</button>

					<button
						className='bg-emerald-500 p-2 m-2 rounded-4xl text-white'
						onClick={() => {
							handlePathChoice(currentNode.middlePath);
							console.log(
								"Updated Items:",
								player?.items.map((item) => item.name)
							);
							console.log("Item Obtained:", item);
						}}>
						{" ^ " + currentNode.middlePath.label}
					</button>

					<button
						className='bg-blue-500 p-2 m-2 rounded-4xl text-white'
						onClick={() => {
							handlePathChoice(currentNode.rightPath);
							console.log(
								"Updated Items:",
								player?.items.map((item) => item.name)
							);
							console.log("Item Obtained:", item);
						}}>
						{currentNode.rightPath.label + " -->"}
					</button>
				</div>
			)}

			<span>
				<button
					className='p-2 m-2 rounded-l-2xl bg-blue-500 hover:bg-blue-300 border-white border-4'
					onClick={() => {
						alert("Search was clicked");
					}}>
					Search
				</button>
				<button
					className={`p-2 m-2 bg-lime-400 hover:bg-lime-200 border-white border-4`}
					onClick={() => alert("Heal was clicked")}>
					Heal Team
				</button>

				<button
					disabled={isDisabled}
					className={`p-2 m-2 rounded-r-2xl border-white border-4 ${isDisabled ? "bg-amber-900 hover:bg-amber-950" : "bg-amber-400 hover:bg-amber-200"}`}
					onClick={() => {
						alert("Battle was clicked");
						navigate("/battle-event");
					}}>
					Battle
				</button>
			</span>

			<button
				className='text-white text-2xl p-2 m-2'
				onClick={() => navigate(-1)}>
				Back
			</button>
		</div>
	);
}
