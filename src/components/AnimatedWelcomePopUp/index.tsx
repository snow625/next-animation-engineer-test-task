'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Lottie from 'lottie-react';

import welcomeJson from './welcomeAnimationLottie.json';
import stampJson from './stampAnimationLottie.json';

const TEXT_CONTENT = {
  bonusAmount: '600',
  free: 'FREE',
  freeSpinsAmount: '30',
  bonusBtn: '10',
};

export default function Animated_Welcome_PopUp() {
  const [isMounted, setMounted] = useState(false);
  const [isVisible, setVisible] = useState(false);

  const handleClose = useCallback(() => {
    setVisible(false);
    setTimeout(() => setMounted(false), 500);
  }, [setVisible, setMounted]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
      setTimeout(() => setVisible(true), 50);
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [handleClose]);

  return (
    <>
      {isMounted && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/80
            transition-opacity duration-500 ease-in-out
            ${isVisible ? 'opacity-100' : 'opacity-0'}`}
          aria-modal="true"
          role="dialog"
          onClick={handleClose}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-[343px] h-[581px] bg-gradient-to-b from-[rgba(46,26,81,0.63)] to-[rgba(36,54,123,0.63)]  rounded-[16px]
              shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1),0_10px_20px_rgba(0,0,0,0.4)]
              flex flex-col items-center justify-center
              transition-all duration-500 ease-in-out
              transform ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
          >
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 w-6 h-6 rounded-full border border-[#000000]
  flex items-center justify-center text-[#ffffff]  leading-none
  transition-transform duration-150 ease-out cursor-pointer z-60
  hover:border-white hover:scale-[1.1] active:scale-[0.95]"
              aria-label="Close"
            >
              <svg
                className="w-[14px] h-[14px]"
                viewBox="0 0 16 16"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M4.11 2.697L2.698 4.11 6.586 8l-3.89 3.89 1.415 1.413L8 9.414l3.89 3.89 1.413-1.415L9.414 8l3.89-3.89-1.415-1.413L8 6.586l-3.89-3.89z"
                  fill="#fff"
                />
              </svg>
            </button>

            <div className="absolute top-[-32px]">
              <div className="absolute inset-0 z-[-1] bg-white opacity-40 w-[359px] ml-[60px] blur-[50px] rounded-[50%]"></div>

              <Lottie
                animationData={welcomeJson}
                loop
                autoplay
                className="w-[469px] ml-[10px] "
              />
            </div>
            <div className="absolute top-[265px]">
              <Lottie
                animationData={stampJson}
                loop={true}
                autoplay={true}
                className="w-[103px] ml-[-180px]"
              />
            </div>

            <div className="absolute top-[290px] flex flex-col items-center justify-center">
              <div className="flex items-center justify-center">
                <Image
                  src="/images/coinGold.png"
                  alt="gold coin"
                  width={100}
                  height={100}
                  className="w-[100px] h-[100px]"
                />
                <p
                  className="text-white text-4xl font-bold ml-[-10px] font-signika"
                  style={{ textShadow: '0 0 20px #ffffffff' }}
                >
                  {TEXT_CONTENT.bonusAmount}K
                </p>
              </div>
              <p
                className="text-white text-4xl font-bold ml-[-10px] mt-[-35px]"
                style={{ textShadow: '0 0 20px #ffffffff' }}
              >
                +
              </p>
              <div className="flex items-center justify-center -mt-[35px]">
                <Image
                  src="/images/coinGreen.png"
                  alt="gold coin"
                  width={100}
                  height={100}
                  className="w-[100px] h-[100px]"
                />
                <p
                  className="text-white text-4xl font-bold -ml-[10px] font-signika"
                  style={{ textShadow: '0 0 20px #ffffffff' }}
                >
                  {`${TEXT_CONTENT.freeSpinsAmount} ${TEXT_CONTENT.free}`}
                </p>
              </div>
              <button
                onClick={handleClose}
                className="mt-[35px] w-[295px] h-[55px] rounded-[28px] bg-gradient-to-b from-[#C1FF39] to-[#86E500]
                  shadow-[inset_0_2px_4px_#ffffff80,_0_4px_8px_#86E50080]
                  text-[30px] font-bold tracking-wide font-signika
                  [color:rgba(54,119,57,1)] [text-shadow:0px_1px_0px_rgba(255,255,255,0.8)] 
                  transform-gpu origin-center active:scale-[0.97] transition duration-150 ease-out cursor-pointer hover:bg-[radial-gradient(50%_50%_at_50%_50%,_#A0FF00_0%,_#5DC200_100%)] hover:transition-shadow hover:shadow-[inset_0_2px_4px_#ffffff80,_0_6px_12px_#5DC200aa]"
              >
                ${TEXT_CONTENT.bonusBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
