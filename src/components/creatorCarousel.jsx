import { creators } from "./creators";
import { useState } from "react";

function CreatorCarousel() {
    const [activeIndex, setActiveIndex] = useState(2);

    const nextSlide = () => {
        setActiveIndex((prev) =>
            prev === creators.length - 1 ? 0 : prev + 1
        );
    };

    const prevSlide = () => {
        setActiveIndex((prev) =>
            prev === 0 ? creators.length - 1 : prev - 1
        );
    };

    return (
        <section className="py-20 min-h-screen bg-gradient-to-br from-purple-950 via-slate-900 to-pink-900">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-4xl text-white font-bold text-center">
                    Explore Millions of Creators
                </h2>

                <p className="text-center text-white text-gray-500 mt-3">
                    Whether you're looking for a creator, explore here.
                </p>

                <div className="flex justify-center gap-6 mt-12">
                    {creators.map((creator, index) => (
                        <div
                            key={creator.id}
                            className={`
    w-72 h-96 rounded-3xl overflow-hidden
        transition-all duration-500
        ${activeIndex === index
                                    ? "scale-125 shadow-2xl z-10"
                                    : "scale-90 opacity-70"
                                }
    `}
                        >
                            <div className="relative w-full h-full">
                                <img
                                    src={creator.image}
                                    alt={creator.title}
                                    className="w-full h-full object-cover"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                                <div className="absolute bottom-4 left-4 right-4 text-white">
                                    <h3 className="font-bold text-lg">
                                        {creator.title}
                                    </h3>

                                    <p className="text-xs mt-2 leading-relaxed">
                                        {creator.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center gap-4 mt-12">
                    <button
                        onClick={prevSlide}
                        className="w-12 h-12 rounded-full bg-white shadow-lg"
                    >
                        ←
                    </button>

                    <button
                        onClick={nextSlide}
                        className="w-12 h-12 rounded-full bg-purple-600 text-white shadow-lg"
                    >
                        →
                    </button>
                </div>
            </div>
        </section>
    );
}

export default CreatorCarousel;