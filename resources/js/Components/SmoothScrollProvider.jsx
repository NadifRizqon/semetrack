import { MotionConfig } from 'motion/react';

export default function SmoothScrollProvider({ children }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}