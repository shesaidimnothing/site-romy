"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const labubuImages = [
  "/img/labubu-wearing-dress-logo-png_seeklogo-615086.png",
  "/img/Pink-Labubu-Playful-Art-Design-PNG.png",
  "/img/pngimg.com - labubu_PNG46.png",
  "/img/pngimg.com - labubu_PNG47.png",
  "/img/pngimg.com - labubu_PNG48.png",
];

interface FallingImage {
  id: number;
  src: string;
  left: number;
  size: number;
  duration: number;
  delay: number;
  slow: boolean;
  startOffset: number; // percentage through the animation to start at
}

interface Sparkle {
  id: number;
  left: number;
  top: number;
  delay: number;
}

export default function Home() {
  const [fallingImages, setFallingImages] = useState<FallingImage[]>([]);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Generate initial falling images - spread across the screen immediately
    const images: FallingImage[] = [];
    for (let i = 0; i < 25; i++) {
      const duration = 8 + Math.random() * 12;
      images.push({
        id: i,
        src: labubuImages[Math.floor(Math.random() * labubuImages.length)],
        left: Math.random() * 100,
        size: 60 + Math.random() * 80,
        duration: duration,
        delay: 0, // No delay - start immediately
        slow: Math.random() > 0.5,
        startOffset: Math.random() * 100, // Start at random point in animation
      });
    }
    setFallingImages(images);

    // Generate sparkles
    const newSparkles: Sparkle[] = [];
    for (let i = 0; i < 30; i++) {
      newSparkles.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 3,
      });
    }
    setSparkles(newSparkles);

    // Continuously add new images
    const interval = setInterval(() => {
      setFallingImages((prev) => {
        const newImage: FallingImage = {
          id: Date.now() + Math.random(),
          src: labubuImages[Math.floor(Math.random() * labubuImages.length)],
          left: Math.random() * 100,
          size: 60 + Math.random() * 80,
          duration: 8 + Math.random() * 12,
          delay: 0,
          slow: Math.random() > 0.5,
          startOffset: 0, // New images start from the top
        };
        // Keep only last 30 images to prevent memory issues
        const updated = [...prev, newImage];
        if (updated.length > 30) {
          return updated.slice(-30);
        }
        return updated;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Sparkles */}
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="sparkle"
          style={{
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`,
            animationDelay: `${sparkle.delay}s`,
          }}
        />
      ))}

      {/* Cascading Labubu images */}
      {fallingImages.map((img) => (
        <div
          key={img.id}
          className={`cascade-img ${img.slow ? "cascade-img-slow" : ""}`}
          style={{
            left: `${img.left}%`,
            width: `${img.size}px`,
            height: `${img.size}px`,
            animationDuration: `${img.duration}s`,
            // Negative delay makes animation start mid-way through
            animationDelay: `-${(img.startOffset / 100) * img.duration}s`,
          }}
        >
          <Image
            src={img.src}
            alt="Labubu"
            fill
            style={{ objectFit: "contain" }}
            sizes={`${img.size}px`}
            priority={img.id < 10}
          />
        </div>
      ))}

      {/* Floating hearts in background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-300 opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${20 + Math.random() * 40}px`,
              animation: `floatHeart ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          >
            ♥
          </div>
        ))}
      </div>

      {/* Main content */}
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-16">
        <div className="message-container glass-card rounded-3xl p-8 md:p-12 max-w-2xl mx-auto text-center">
          {/* Big heart */}
          <div className="mb-6">
            <span className="heart-icon text-6xl md:text-8xl">💕</span>
          </div>

          {/* Main message */}
          <h1 className="love-text text-3xl md:text-5xl lg:text-6xl leading-tight mb-6">
            Désolé d&apos;être un mauvais copain
          </h1>

          <div className="w-24 h-1 bg-gradient-to-r from-pink-300 via-pink-500 to-pink-300 mx-auto my-6 rounded-full" />

          <p className="love-text text-4xl md:text-6xl lg:text-7xl font-bold">
            Je t&apos;aime très fort
          </p>

          <h2 className="mt-8 text-3xl md:text-5xl font-bold text-pink-600" style={{ fontFamily: "'Pacifico', cursive" }}>
            Romy
          </h2>

        </div>
      </main>
    </div>
  );
}
