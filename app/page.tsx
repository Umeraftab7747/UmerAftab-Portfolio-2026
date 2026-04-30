"use client";

import { useEffect, useState, useMemo, Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture, useProgress, Text, Float } from '@react-three/drei';
import { getProject } from '@theatre/core';
import { SheetProvider, PerspectiveCamera } from '@theatre/r3f';
import { editable as e } from '@theatre/r3f';
import studio from '@theatre/studio';
import extension from '@theatre/r3f/dist/extension';
import * as THREE from 'three';
import state from './state.json';

// Initialize Theatre.js studio (Disabled for final production view)
if (typeof window !== 'undefined') {
  // studio.extend(extension);
  // studio.initialize(); // Uncomment to edit animations again
}


function Navbar({ visible }: { visible: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav
      className={`fixed top-0 left-0 w-full px-6 py-5 md:px-12 flex items-center justify-between z-20 transition-all duration-1000 ease-out bg-white/5 backdrop-blur-md border-b border-white/10 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8 pointer-events-none'
        }`}
    >
      {/* Logo */}
      <div className="text-white text-xl md:text-2xl font-serif tracking-wide select-none">
        Umer Aftab.
      </div>

      {/* Desktop Menu - Absolute Center */}
      <ul className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center space-x-10 text-xs text-gray-400 uppercase tracking-[0.2em]">
        <li className="text-white cursor-pointer transition-colors duration-300">Home</li>
        <li className="text-white cursor-pointer transition-colors duration-300">Work</li>
        <li className="text-white cursor-pointer transition-colors duration-300">About</li>
        <li className="text-white cursor-pointer transition-colors duration-300">Contact</li>
      </ul>

      {/* Empty div for flexbox spacing balance on desktop */}
      <div className="hidden md:block w-24"></div>

      {/* Mobile Menu Icon */}
      <div className="md:hidden text-white cursor-pointer z-50" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 7h16M4 12h16M4 17h16"} />
        </svg>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl transition-all duration-500 ease-in-out md:hidden flex flex-col items-center overflow-hidden ${isMenuOpen ? 'max-h-[300px] border-b border-white/10 py-8' : 'max-h-0 py-0'
          }`}
      >
        <ul className="flex flex-col items-center space-y-6 text-xs text-gray-400 uppercase tracking-[0.2em]">
          <li className="text-white cursor-pointer transition-colors duration-300">Home</li>
          <li className="hover:text-white cursor-pointer transition-colors duration-300">Work</li>
          <li className="hover:text-white cursor-pointer transition-colors duration-300">About</li>
          <li className="hover:text-white cursor-pointer transition-colors duration-300">Contact</li>
        </ul>
      </div>
    </nav>
  );
}

function CustomLoader({ onFinished }: { onFinished: () => void }) {
  const { active, progress } = useProgress();
  const [visible, setVisible] = useState(true);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    if (!active) {
      // Exactly 0.4 seconds after everything is loaded, start fading out
      const t1 = setTimeout(() => {
        setOpacity(0);
      }, 400);

      // Tell the animation to start after the fade out completes (500ms transition)
      const t2 = setTimeout(() => {
        setVisible(false);
        onFinished();
      }, 900);

      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
  }, [active, onFinished]);

  if (!visible) return null;

  return (
    <div
      className="absolute top-0 left-0 w-screen h-screen bg-black z-50 flex flex-col items-center justify-center pointer-events-none transition-opacity duration-500 ease-in-out"
      style={{ opacity }}
    >
      <div className="w-[300px] h-[4px] bg-[#222] rounded overflow-hidden">
        <div className="h-full bg-white transition-all duration-300 ease-out" style={{ width: `${progress === 0 ? 100 : progress}%` }} />
      </div>
      <p className="text-white uppercase tracking-widest text-xs mt-5 font-sans">
        Loading Experience {progress === 0 ? 100 : progress.toFixed(0)}%
      </p>
    </div>
  );
}

function HeroText({ startAnimation }: { startAnimation: boolean }) {
  const [opacity, setOpacity] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (startAnimation) {
      // Fade in smoothly after a short delay so it matches the scene reveal
      const t = setTimeout(() => {
        let currentOpacity = 0;
        const interval = setInterval(() => {
          currentOpacity += 0.02;
          setOpacity(Math.min(currentOpacity, 1));
          if (currentOpacity >= 1) clearInterval(interval);
        }, 16);
      }, 800);
      return () => clearTimeout(t);
    }
  }, [startAnimation]);

  return (
    <e.group theatreKey="HeroText" position={[3, 1.5, 2]}>
      <Float speed={2.5} rotationIntensity={0.2} floatIntensity={1.5}>
        <Text
          position={isMobile ? [-3, 0.02, 0] : [-2.5, -0.5, 0]}
          fontSize={isMobile ? 0.22 : 0.5}
          color="white"
          fillOpacity={opacity}
          anchorX="center"
          anchorY="middle"
          fontWeight="bold"
          outlineColor="#00000041"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuGKYMZhrib2Bg-4.ttf"
        >
          I Am Umer Aftab.
        </Text>
        <Text
          position={isMobile ? [-3, -0.2, 0] : [-2.7, -0.99, 0]}
          fontSize={isMobile ? 0.08 : 0.125}
          color="white"
          fillOpacity={opacity}
          anchorX="center"
          anchorY="middle"
          fontWeight="bold"
          maxWidth={isMobile ? 1.8 : 2.8}
          textAlign="center"
          outlineColor="#00000041"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuGKYMZhrib2Bg-4.ttf"
        >
          Senior Software Engineer for Your Websites and Mobile Apps
        </Text>
      </Float>
    </e.group>
  );
}

function SceneImages({ sheet, startAnimation }: { sheet: any, startAnimation: boolean }) {
  const [tex1, tex2, tex3, tex4] = useTexture(['/1.png', '/2.png', '/3.png', '/4.png?v=2']);
  const [isMobile, setIsMobile] = useState(false);
  const islandRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (islandRef.current && isMobile) {
      islandRef.current.position.y = 0.8 + Math.sin(state.clock.elapsedTime * 1.5) * 0.08;
    }
  });

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (startAnimation) {
      sheet.project.ready.then(() => {
        // Force play without any cleanup interruptions
        sheet.sequence.position = 0;
        sheet.sequence.play({ iterationCount: 1, range: [0, 10] });
      });
    }
  }, [sheet, startAnimation]);

  const getArgs = (tex: THREE.Texture, height = 4): [number, number] => {
    const image = tex.image as any;
    const aspect = image.width / image.height;
    return [height * aspect, height];
  };

  // On mobile, we swap the textures so Image 2 uses Image 4's coordinates and animation!
  const displayTex2 = isMobile ? tex4 : tex2;
  const displayTex4 = isMobile ? tex2 : tex4;

  return (
    <>
      <e.mesh theatreKey="Image1">
        <planeGeometry args={getArgs(tex1)} />
        <meshBasicMaterial map={tex1} side={THREE.DoubleSide} transparent />
      </e.mesh>
      <e.mesh theatreKey="Image2">
        <planeGeometry args={getArgs(displayTex2)} />
        <meshBasicMaterial map={displayTex2} side={THREE.DoubleSide} transparent />
      </e.mesh>
      <e.mesh theatreKey="Image3">
        <planeGeometry args={getArgs(tex3)} />
        <meshBasicMaterial map={tex3} side={THREE.DoubleSide} transparent />
      </e.mesh>





      <group ref={islandRef} position={isMobile ? [0.4, 12.1, 0] : [0, 12, 0]}>
        <e.mesh theatreKey="Image4">
          <planeGeometry args={isMobile ? [getArgs(displayTex4, 14)[0] * 1.15, 13] : getArgs(displayTex4)} />
          <meshBasicMaterial map={displayTex4} side={THREE.DoubleSide} transparent />
        </e.mesh>
      </group>





    </>
  );
}

export default function Page() {
  const sheet = useMemo(() => getProject('Scrollytelling-v2', { state }).sheet('Scene'), []);
  const [isReady, setIsReady] = useState(false);
  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  if (!isReady) return null;

  return (
    <main className="w-screen h-screen bg-black overflow-hidden m-0 p-0 relative">
      <Navbar visible={startAnimation} />
      <Canvas>
        <SheetProvider sheet={sheet}>
          <PerspectiveCamera
            theatreKey="Camera"
            makeDefault
            position={[0, 0, 5]}
            fov={75}
          />
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 10]} intensity={1} />

          <Suspense fallback={null}>
            <SceneImages
              sheet={sheet}
              startAnimation={startAnimation}
            />
            <HeroText startAnimation={startAnimation} />
          </Suspense>
        </SheetProvider>
      </Canvas>
      <CustomLoader onFinished={() => setStartAnimation(true)} />
    </main>
  );
}
