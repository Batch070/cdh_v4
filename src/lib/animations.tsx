import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

// Fade up animation variant
export const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
};

// Fade in from side
export const fadeLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
};

export const fadeRight = {
    hidden: { opacity: 0, x: 60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
};

// Stagger children
export const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.2,
        },
    },
};

// Scale in
export const scaleIn = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
};

// Section wrapper with scroll trigger
interface AnimateSectionProps {
    children: React.ReactNode;
    className?: string;
    variant?: "fadeUp" | "fadeLeft" | "fadeRight" | "scaleIn";
    delay?: number;
}

export function AnimateSection({
    children,
    className = "",
    variant = "fadeUp",
    delay = 0,
}: AnimateSectionProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    const variants = {
        fadeUp,
        fadeLeft,
        fadeRight,
        scaleIn,
    }[variant];

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={variants}
            transition={{ delay }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// Stagger wrapper
export function AnimateStagger({
    children,
    className = "",
}: {
    children: React.ReactNode;
    className?: string;
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// Stagger child
export function AnimateItem({
    children,
    className = "",
    variant = "fadeUp",
}: {
    children: React.ReactNode;
    className?: string;
    variant?: "fadeUp" | "fadeLeft" | "fadeRight" | "scaleIn";
}) {
    const variants = { fadeUp, fadeLeft, fadeRight, scaleIn };
    return (
        <motion.div variants={variants[variant]} className={className}>
            {children}
        </motion.div>
    );
}
