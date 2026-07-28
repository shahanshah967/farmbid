import {
  Sprout,
  Search,
  TrendingUp,
  Rocket,
} from "lucide-react";

export default function Story() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}

          <div>

            <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
              Our Story
            </span>

            <h2 className="mt-6 text-5xl font-bold text-gray-900 leading-tight">
              Every Harvest Deserves
              <span className="text-green-700">
                {" "}A Fair Price
              </span>
            </h2>

            <p className="mt-8 text-lg leading-9 text-gray-600">
              India's farmers invest months of hard work, time, and resources
              into cultivating crops. Yet, when it's time to sell, many are
              forced to depend on limited market information, uncertain pricing,
              and intermediaries.
            </p>

            <p className="mt-6 text-lg leading-9 text-gray-600">
              Farmers often travel long distances without knowing which mandi
              offers the best price. This lack of transparency can lead to
              unnecessary costs and lower earnings.
            </p>

            <p className="mt-6 text-lg leading-9 text-gray-600">
              FarmBid was created to solve this challenge. By combining
              technology, live market intelligence, and data-driven
              recommendations, we empower farmers to compare prices, calculate
              profits, connect with verified buyers, and make confident selling
              decisions.
            </p>

            <div className="mt-10 border-l-4 border-green-600 pl-6">

              <h3 className="text-2xl font-bold text-gray-900">
                Our Promise
              </h3>

              <p className="mt-3 text-gray-600 leading-8">
                Every farmer deserves transparent markets, better prices,
                and the confidence to choose where and when to sell.
              </p>

            </div>

          </div>

          {/* RIGHT */}

          <div className="space-y-8">

            {/* Card 1 */}

            <div className="flex gap-5 bg-green-50 rounded-3xl p-6 shadow-sm hover:shadow-xl transition">

              <div className="w-16 h-16 rounded-full bg-green-700 flex items-center justify-center text-white">

                <Sprout size={32} />

              </div>

              <div>

                <h3 className="text-2xl font-bold">
                  The Challenge
                </h3>

                <p className="text-gray-600 mt-2 leading-7">
                  Farmers often lack access to reliable market information,
                  resulting in lower profits and dependence on middlemen.
                </p>

              </div>

            </div>

            {/* Card 2 */}

            <div className="flex gap-5 bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition border">

              <div className="w-16 h-16 rounded-full bg-green-700 flex items-center justify-center text-white">

                <Search size={32} />

              </div>

              <div>

                <h3 className="text-2xl font-bold">
                  The Idea
                </h3>

                <p className="text-gray-600 mt-2 leading-7">
                  Build a single platform where farmers can compare mandi
                  prices, estimate profits, and discover the best market before
                  leaving their farms.
                </p>

              </div>

            </div>

            {/* Card 3 */}

            <div className="flex gap-5 bg-green-50 rounded-3xl p-6 shadow-sm hover:shadow-xl transition">

              <div className="w-16 h-16 rounded-full bg-green-700 flex items-center justify-center text-white">

                <TrendingUp size={32} />

              </div>

              <div>

                <h3 className="text-2xl font-bold">
                  The Solution
                </h3>

                <p className="text-gray-600 mt-2 leading-7">
                  FarmBid combines real-time pricing, AI-powered recommendations,
                  verified buyers, and profit analytics into one easy-to-use
                  platform.
                </p>

              </div>

            </div>

            {/* Card 4 */}

            <div className="flex gap-5 bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition border">

              <div className="w-16 h-16 rounded-full bg-green-700 flex items-center justify-center text-white">

                <Rocket size={32} />

              </div>

              <div>

                <h3 className="text-2xl font-bold">
                  The Future
                </h3>

                <p className="text-gray-600 mt-2 leading-7">
                  Our vision is to build India's most trusted agricultural
                  marketplace where every farmer has access to transparent,
                  data-driven selling decisions.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}