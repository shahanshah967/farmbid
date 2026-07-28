import Hero from "../components/markets/Hero";
import LivePrices from "../components/markets/LivePrices";
import Recommendation from "../components/markets/Recommendation";

export default function MarketsPage() {
    return (
        <main className="bg-[#FAFBF8] overflow-hidden">
            <Hero />
            <LivePrices />
            <Recommendation />
        </main>
    );
}