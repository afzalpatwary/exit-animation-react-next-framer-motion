import Head from "next/head";
import Inner from "@/components/Layout/Inner";
import Image from "next/image";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function Selected() {
  const imagePaths = [
    "/images/1.jpg","/images/2.jpg","/images/3.jpg","/images/4.jpg",
    "/images/5.jpg","/images/6.jpg","/images/7.jpg","/images/8.jpg",
    "/images/1.jpg","/images/2.jpg","/images/3.jpg","/images/4.jpg",
    "/images/5.jpg","/images/6.jpg","/images/7.jpg","/images/8.jpg",
    "/images/1.jpg","/images/2.jpg","/images/3.jpg","/images/4.jpg",
    "/images/5.jpg","/images/6.jpg","/images/7.jpg","/images/8.jpg",
    "/images/1.jpg",
  ];

  const [selectedImage, setSelectedImage] = useState(imagePaths[0]);
  const containerRef = useRef(null);

  const scrollX = useMotionValue(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Smoothly animate scroll value
    const unsubscribe = scrollX.onChange((latest) => {
      // Calculate current image based on scroll position
      const imageWidth = 150 + 24; // image width + gap
      const index = Math.round(latest / imageWidth);
      const clampedIndex = Math.min(Math.max(index, 0), imagePaths.length - 1);
      setSelectedImage(imagePaths[clampedIndex]);
    });

    const handleWheel = (e) => {
      e.preventDefault();
      const targetScroll = container.scrollLeft + e.deltaY;
      animate(scrollX, targetScroll, { type: "spring", stiffness: 200, damping: 25 });
      container.scrollLeft = targetScroll;
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      unsubscribe();
    };
  }, [imagePaths, scrollX]);

  return (
    <>
      <Head>
        <title>Selected</title>
      </Head>
      <Inner>
        <div className="flex flex-col items-center gap-10">
          {/* Scrollable row */}
          <motion.div
            ref={containerRef}
            className="selected-image-row w-full overflow-x-auto flex flex-nowrap gap-6 cursor-pointer select-none py-4"
            style={{ userSelect: "none" }}
          >
            {imagePaths.map((src, i) => (
              <motion.div
                key={i}
                className="flex-shrink-0"
                onClick={() => setSelectedImage(src)}
                layout
              >
                <Image
                  src={src}
                  alt={`image-${i}`}
                  width={150}
                  height={150}
                  className={`rounded-full shadow-lg transition-transform duration-200 ${
                    selectedImage === src ? "scale-[1.05] ring-4 ring-blue-400" : ""
                  }`}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Image preview */}
          <motion.div
            key={selectedImage}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Image
              src={selectedImage}
              alt="preview"
              width={400}
              height={400}
              className="rounded-full shadow-xl border-8 border-gray-100"
            />
          </motion.div>
        </div>

        <style jsx>{`
          .selected-image-row::-webkit-scrollbar {
            display: none;
          }
          .selected-image-row {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
      </Inner>
    </>
  );
}
