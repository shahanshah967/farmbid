import {
    FileText,
    BarChart3,
    Calculator,
    Handshake,
    IndianRupee,
    ArrowRight,
} from "lucide-react";

const steps = [
    {
        icon: FileText,
        title: "1. Add Crop Details",
        desc: "Enter crop, quantity, quality and location.",
    },
    {
        icon: BarChart3,
        title: "2. Get Best Markets",
        desc: "Compare live mandi prices and AI recommendations.",
    },
    {
        icon: Calculator,
        title: "3. Check Profit",
        desc: "Estimate profit after transport and other costs.",
    },
    {
        icon: Handshake,
        title: "4. Connect & Sell",
        desc: "Sell directly to verified buyers or auctions.",
    },
    {
        icon: IndianRupee,
        title: "5. Earn More",
        desc: "Receive secure payment at the best market price.",
    },
];

export default function HowItWorks() {
    return (
        <section className="py-24 bg-[#FAFBF8]">

            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <div className="text-center">

                    <h2 className="text-5xl font-bold text-gray-900">
                        How FarmBid Works
                    </h2>

                    <p className="mt-4 text-gray-600 text-lg">
                        5 simple steps to sell your crops smarter
                    </p>

                </div>

                {/* Steps */}

                <div className="mt-20 grid lg:grid-cols-5 gap-8 items-start">

                    {steps.map((step, index) => {

                        const Icon = step.icon;

                        return (

                            <div
                                key={index}
                                className="relative flex flex-col items-center text-center"
                            >

                                {/* Arrow */}

                                {index !== steps.length - 1 && (

                                    <ArrowRight
                                        className="
                      hidden
                      lg:block
                      absolute
                      top-8
                      -right-12
                      text-green-600
                    "
                                        size={30}
                                    />

                                )}

                                {/* Icon */}

                                <div className="
                    w-20
                    h-20
                    rounded-full
                    bg-green-100
                    flex
                    items-center
                    justify-center
                    shadow-md
                  ">

                                    <Icon
                                        size={36}
                                        className="text-green-700"
                                    />

                                </div>

                                {/* Title */}

                                <h3 className="mt-6 text-xl font-bold text-gray-900">

                                    {step.title}

                                </h3>

                                {/* Description */}

                                <p className="mt-3 text-gray-600 leading-7">

                                    {step.desc}

                                </p>

                            </div>

                        );

                    })}

                </div>

            </div>

        </section>
    );
}