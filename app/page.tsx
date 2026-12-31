
'use client';

import { useState, useRef } from 'react';
import DomeGallery from '@/components/DomeGallery';
import InteractionFlow from '@/components/InteractionFlow';

export default function Home() {
  const [showLetter, setShowLetter] = useState(false);
const [showGallery, setShowGallery] = useState(false);
const [musicStarted, setMusicStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userImages = [
    '/1.jpg',
    '/2.jpg',
    '/3.jpg',
    '/4.jpg',
    '/5.jpg',
    '/6.jpg',
    '/7.jpg',
    '/8.jpg',
    '/9.jpg',
    '/10.jpg',
    '/11.jpg',
    '/12.jpg',
    '/13.jpg',
    '/14.jpg',
    '/15.jpg',
  ];

  return (
  <main className="min-h-screen w-full bg-[#060010] text-white">
    <audio ref={audioRef} src="/love.mp3" loop preload="auto" />
      {!showLetter ? (
        <InteractionFlow
  onFlowComplete={() => setShowLetter(true)}
  onStartMusic={() => {
    setMusicStarted(true);
    audioRef.current?.play();
  }}
/>
      ) : !showGallery ? (
        <section className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
          <div className="mb-8 text-4xl">✨</div>

          <p className="mb-4 text-sm tracking-[0.3em] text-pink-300">
            A NEW CHAPTER BEGINS
          </p>

          <h1 className="mb-10 text-4xl font-bold leading-tight md:text-6xl">
            Happy New Year,
            <span className="mt-2 block text-pink-300">
              Lala! ❤️
            </span>
          </h1>

          <div className="max-w-xl space-y-6 text-base leading-8 text-gray-300">
            <p>
              As we welcome another year, I hope this year
              surrounds you with endless happiness, beautiful
              opportunities, and all the good things you deserve.
              May life bring you closer to wonderful people, and
              may you always be surrounded by those who genuinely
              love, care for, and appreciate you.
            </p>

            <p>
              Aku benar-benar bersyukur karena sampai hari ini
              aku masih diberi kesempatan untuk menjadi bagian
              dari ceritamu. Di antara banyak hal yang datang
              dan pergi dalam hidup, I'm truly grateful that
              I get to share a part of this journey with you.
            </p>

            <p>
              I hope you will always have a thousand reasons
              to smile, the courage to keep going, and the
              strength to chase every dream you've ever wished
              for. No matter how difficult the journey gets,
              I hope you never stop believing in yourself.
            </p>

            <p>
              Thank you for being a beautiful part of my life.
              And as we step into this new chapter, I hope we
              can continue walking side by side, making more
              memories, sharing more stories, and facing
              whatever comes next together.
            </p>

            <p className="pt-4 text-xl font-semibold text-pink-300">
              Here's to another year of us.
            </p>

            <p className="text-xl font-bold text-pink-300">
              I love you, Lala. Happy New Year! ❤️
            </p>
          </div>

          <button
            onClick={() => setShowGallery(true)}
            className="mt-12 rounded-full border border-pink-300 px-8 py-3 text-pink-200 transition duration-300 hover:bg-pink-300 hover:text-black"
          >
            Open Our Memories ✨
          </button>

          <p className="mt-6 text-xs text-gray-500">
            Made with love, just for you.
          </p>
        </section>
      ) : (
        <>
          <audio src="/pretty.mp3" autoPlay loop />
          <div className="h-screen w-full">
            <DomeGallery
              images={userImages}
              fit={0.8}
              minRadius={600}
              maxVerticalRotationDeg={0}
              segments={34}
              dragDampening={2}
              grayscale={false}
              autoRotationSpeed={0.1}
            />
          </div>
        </>
      )}
    </main>
  );
}
