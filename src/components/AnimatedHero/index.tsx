'use client';

import Lottie from 'lottie-react';
import animationData from './heroAnimationLottie.json';

interface IProps {
  className?: string;
}

export default function AnimatedHero(props: IProps) {
  const { className = '' } = props;

  return <Lottie animationData={animationData} loop autoplay className={className} />;
}
