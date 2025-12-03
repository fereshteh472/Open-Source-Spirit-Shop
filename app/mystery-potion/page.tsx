import PotionInfo from "@/components/potions/potion-info";
import { fetchRandonTrendingPotion } from "@/lib/github";
import { notFound } from "next/navigation";

export const generateMetadata = async () => {
    const potion = await fetchRandonTrendingPotion();

    return {
        title: `Mystery Potion - ${potion?.name}`,
        description: potion?.description,
        alternates: {
            canonical: `/mystery-potion`,
        },
    };
};

export default async function MysteryPotion() {
    const potion = await fetchRandonTrendingPotion(); 
    if (!potion) {
            notFound();
        }
    return <PotionInfo potion={potion}/>;
}