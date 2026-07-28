import {
    HeartHandshake,
    ShieldCheck,
    Lightbulb,
    Leaf,
    Users,
    Award,
} from "lucide-react";

const values = [
    {
        icon: HeartHandshake,
        title: "Farmer First",
        description:
            "Every feature we build starts with one question: How does this help farmers earn more and make better decisions?",
    },
    {
        icon: ShieldCheck,
        title: "Transparency",
        description:
            "We believe farmers deserve accurate pricing, verified buyers, and complete transparency throughout the selling process.",
    },
    {
        icon: Lightbulb,
        title: "Innovation",
        description:
            "We leverage modern technology, data, and AI to simplify agricultural marketing and improve decision-making.",
    },
    {
        icon: Users,
        title: "Community",
        description:
            "We aim to strengthen connections between farmers, buyers, FPOs, traders, and agricultural businesses.",
    },
    {
        icon: Leaf,
        title: "Sustainability",
        description:
            "Supporting profitable farming today contributes to stronger rural communities and sustainable agriculture tomorrow.",
    },
    {
        icon: Award,
        title: "Excellence",
        description:
            "We continuously improve our platform to deliver reliable, secure, and high-quality experiences for every user.",
    },
];

export default function Values() {
    return (
        <section className="py-24 bg-white">

            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <div className="text-center max-w-3xl mx-auto">

                    <span className="inline-block px-4 py-2 rounded-full bg-green-100 text-green-700 font-medium">
                        Our Values
                    </span>

                    <h2 className="mt-6 text-5xl font-bold text-gray-900">
                        The Principles That
                        <span className="text-green-700"> Guide Everything We Do</span>
                    </h2>

                    <p className="mt-6 text-lg text-gray-600 leading-8">
                        At FarmBid, our values shape every product decision,
                        every innovation, and every interaction with the farming
                        community.
                    </p>

                </div>

                {/* Values Grid */}

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

                    {values.map((value, index) => {

                        const Icon = value.icon;

                        return (

                            <div
                                key={index}
                                className="
                  group
                  rounded-3xl
                  border
                  border-gray-100
                  bg-white
                  p-8
                  shadow-lg
                  hover:shadow-2xl
                  hover:-translate-y-2
                  transition-all
                  duration-300
                "
                            >

                                <div className="
                  w-20
                  h-20
                  rounded-2xl
                  bg-green-100
                  flex
                  items-center
                  justify-center
                  group-hover:bg-green-700
                  transition
                ">

                                    <Icon
                                        size={38}
                                        className="text-green-700 group-hover:text-white transition"
                                    />

                                </div>

                                <h3 className="mt-8 text-2xl font-bold text-gray-900">

                                    {value.title}

                                </h3>

                                <p className="mt-5 text-gray-600 leading-8">

                                    {value.description}

                                </p>

                            </div>

                        );

                    })}

                </div>

                {/* Quote Section */}

                <div className="mt-24 rounded-3xl bg-gradient-to-r from-green-700 to-emerald-600 p-12 text-center text-white">

                    <h3 className="text-4xl font-bold leading-tight">
                        "When farmers prosper, communities grow,
                        economies strengthen, and nations thrive."
                    </h3>

                    <p className="mt-6 text-green-100 text-lg max-w-3xl mx-auto leading-8">
                        FarmBid exists to empower every farmer with technology,
                        transparency, and opportunities that create lasting impact.
                    </p>

                </div>

            </div>

        </section>
    );
}