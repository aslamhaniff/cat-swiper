import React, { useState } from "react";

const cats = [
    "https://cataas.com/cat?1",
    "https://cataas.com/cat?2",
    "https://cataas.com/cat?3",
    "https://cataas.com/cat?4",
    "https://cataas.com/cat?5",
    "https://cataas.com/cat?6",
    "https://cataas.com/cat?7",
    "https://cataas.com/cat?8",
    "https://cataas.com/cat?9",
    "https://cataas.com/cat?10",
];

function CatSwiper({ onLike }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [startX, setStartX] = useState(null);
    const [currentX, setCurrentX] = useState(0);
    const [isDragging, setIsDragging] = useState(false);

    const handleTouchStart = (e) => {
        setStartX(e.touches[0].clientX);
        setIsDragging(true);
    };

    const handleTouchMove = (e) => {
        if (!isDragging) return;
        setCurrentX(e.touches[0].clientX - startX);
    };

    const handleTouchEnd = () => {
        if (!isDragging) return;
        setIsDragging(false);

        if (currentX > 80) {
            onLike(cats[currentIndex]);
        }

        setCurrentIndex(currentIndex + 1);
        setStartX(null);
        setCurrentX(0);
    };

    const handleMouseDown = (e) => {
        setStartX(e.clientX);
        setIsDragging(true);
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        setCurrentX(e.clientX - startX);
    };

    const handleMouseUp = () => {
        if (!isDragging) return;
        setIsDragging(false);

        if (currentX > 80) {
            onLike(cats[currentIndex]);
        }

        setCurrentIndex(currentIndex + 1);
        setStartX(null);
        setCurrentX(0);
    };

    const handleLike = () => {
        onLike(cats[currentIndex]);
        setCurrentIndex(currentIndex + 1);
    };

    const handleDislike = () => {
        setCurrentIndex(currentIndex + 1);
    };

    if (currentIndex >= cats.length) {
        return (
            <div>
                <h2>All done!</h2>
            </div>
        );
    }

    return (
        <div>
            <p>Cat {currentIndex + 1} of {cats.length}</p>

            <img
                className="cat-image"
                src={cats[currentIndex]}
                alt={`cat ${currentIndex}`}
                style={{
                    transform: `translateX(${currentX}px)`,
                    transition: isDragging ? "none" : "transform 0.3s",
                    cursor: isDragging ? "grabbing" : "grab",
                    userSelect: "none"
                }}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={() => {
                    if (isDragging) {
                        handleMouseUp();
                    }
                }}
                draggable={false}
            />

            <p>Swipe right to like, left to dislike</p>

            <div style={{ display: "flex", gap: "20px", justifyContent: "center", marginTop: "20px" }}>
                <button
                    onClick={handleDislike}
                    style={{
                        padding: "15px 30px",
                        fontSize: "18px",
                        backgroundColor: "#ff6b6b",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer"
                    }}
                >
                    👎 Nope
                </button>
                <button
                    onClick={handleLike}
                    style={{
                        padding: "15px 30px",
                        fontSize: "18px",
                        backgroundColor: "#51cf66",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer"
                    }}
                >
                    👍 Like
                </button>
            </div>
        </div>
    );
}

export default CatSwiper;