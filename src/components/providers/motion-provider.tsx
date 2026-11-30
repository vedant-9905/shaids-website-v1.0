'use client';

import { MotionConfig } from 'framer-motion';
import React from 'react';

/**
 * Globally respects the user's `prefers-reduced-motion` OS setting across all
 * framer-motion animations.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

