import { useState } from "react";

function ImageCycler({ images, alt, href, className = "", accentClass = "bg-white" }) {
    const [index, setIndex] = useState(0);
    const count = images.length;

    const prev = () => setIndex((i) => (i - 1 + count) % count);
    const next = () => setIndex((i) => (i + 1) % count);

    const img = (
        <img
            className={className}
            src={images[index]}
            alt={`${alt} ${index + 1}/${count}`}
        />
    );

    if (count <= 1) {
        return href ? <a href={href}>{img}</a> : img;
    }

    const arrowClass =
        "absolute top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 " +
        "text-white text-xl flex items-center justify-center duration-300 cursor-pointer";

    return (
        <div className="relative">
            {href ? <a href={href}>{img}</a> : img}

            <button type="button" aria-label="Previous image" onClick={prev} className={`${arrowClass} left-2`}>
                &#8249;
            </button>
            <button type="button" aria-label="Next image" onClick={next} className={`${arrowClass} right-2`}>
                &#8250;
            </button>

            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {images.map((_, i) => (
                    <button
                        type="button"
                        key={i}
                        aria-label={`Go to image ${i + 1}`}
                        onClick={() => setIndex(i)}
                        className={`w-2.5 h-2.5 rounded-full duration-300 ${
                            i === index ? accentClass : "bg-white/40 hover:bg-white/70"
                        }`}
                    />
                ))}
            </div>
        </div>
    );
}

export default ImageCycler;
