import {
    Users,
    MapPinned,
    IndianRupee,
    Trophy,
} from "lucide-react";

const stats = [
    {
        icon: Users,
        number: "50,000+",
        title: "Farmers",
        description: "Successfully using FarmBid",
    },
    {
        icon: MapPinned,
        number: "800+",
        title: "Mandis",
        description: "Connected across India",
    },
    {
        icon: IndianRupee,
        number: "₹500 Cr+",
        title: "Trade Value",
        description: "Worth of crops traded",
    },
    {
        icon: Trophy,
        number: "98%",
        title: "Satisfaction",
        description: "Happy farmers & buyers",
    },
];

export default function Stats() {
    return (
        <section className="py-24 bg-gradient-to-r from-green-700 via-green-600 to-green-700">

            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <div className="text-center text-white">

                    <h2 className="text-5xl font-bold">
                        Trusted by Farmers Across India
                    </h2>

                    <p className="mt-4 text-green-100 text-lg">
                        Our growing network is helping farmers earn more every season.
                    </p>

                </div>

                {/* Statistics Cards */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

                    {stats.map((stat, index) => {

                        const Icon = stat.icon;

                        return (

                            <div
                                key={index}
                                className="
                  bg-white/10
                  backdrop-blur-lg
                  border
                  border-white/20
                  rounded-3xl
                  p-8
                  text-center
                  hover:-translate-y-2
                  hover:bg-white/20
                  transition-all
                  duration-300
                "
                            >

                                <div className="
                    w-20
                    h-20
                    mx-auto
                    rounded-full
                    bg-white
                    flex
                    items-center
                    justify-center
                  ">

                                    <Icon
                                        size={38}
                                        className="text-green-700"
                                    />

                                </div>

                                <h3 className="mt-6 text-5xl font-bold text-white">
                                    {stat.number}
                                </h3>

                                <h4 className="mt-3 text-2xl font-semibold text-white">
                                    {stat.title}
                                </h4>

                                <p className="mt-3 text-green-100 leading-7">
                                    {stat.description}
                                </p>

                            </div>

                        );

                    })}

                </div>

            </div>

        </section>
    );
}