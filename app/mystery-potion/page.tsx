import PotionInfo from "@/components/potions/potion-info";
import { fetchRandonTrendingPotion } from "@/lib/github";
import { notFound } from "next/navigation";

export default async function MysteryPotion() {
    const potion = await fetchRandonTrendingPotion(); 
    if (!potion) {
            notFound();
        }
    return <PotionInfo potion={potion}/>;
}