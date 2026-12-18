import { useNavigate } from "react-router-dom";
import { getPlayer } from "../store/GameStore";
import type { Item } from "../core/entities/Item";
import { useEffect, useState } from "react";

export function InventorySearch() {

    const player = getPlayer();
    const navigate = useNavigate();
    // const [itemsList, setItemsList] = useState<Item | null>(null);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {

        if (!player) {
            navigate("/");
        }

        // setItemsList(itemsList);

        console.log(player.items)

    }, [player, navigate])

    // function displayItemsList(itemsList: Item[]) {

    //     for (let i: number = 0; i < itemsList.length; i += 1) {
    //         itemsList.toString();
    //     }
    // }

    const filteredItems: Item[] = player.items.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center">
            <h1 className="text-6xl text-white font-black">Inventory Search</h1>

            <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search items..."
                className="w-full max-w-xl p-3 m-6 rounded-xl bg-slate-800 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:border-blue-400"
            />

            {filteredItems.length === 0 ? (
                <p className="text-slate-400 text-lg">
                    {player.items.length === 0
                        ? "Your inventory is empty."
                        : `No items match "${searchQuery}".`}
                </p>
            ) : (
                <div className="w-full max-w-xl flex flex-col gap-3">
                    {filteredItems.map((item, index) => (
                        <div
                            key={`${item.id}-${index}`}
                            className="flex justify-between items-center p-4 rounded-xl bg-slate-800 border border-slate-700"
                        >
                            <div>
                                <h2 className="text-xl font-bold">{item.name}</h2>
                                {"description" in item && item.description && (
                                    <p className="text-sm text-slate-400">{item.description}</p>
                                )}
                                <p>{item.itemIcon}</p>
                            </div>

                            <span className="px-3 py-1 rounded-lg bg-slate-700 font-semibold text-amber-300">
                                x{item.quantity}
                            </span>
                        </div>
                    ))}
                </div>
            )}


            <h2 className="text-white text-2xl p-2 m-2">Coming Soon...</h2>

            <ul className="text-white">
                {player.items.map((item, index) => (
                    <li key={item.id ?? index}>{item.name}</li>
                ))}
            </ul>

            <button
                className="text-white text-2xl p-2 m-2"
                onClick={() => navigate(-1)}
            >
                Back
            </button>

        </div>
    );
}