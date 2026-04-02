'use client'
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

function Entry() {
    const overlayRef = useRef(null);
    const textRef = useRef(null);
    const subtextRef = useRef(null);
    const lineRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();

        //  fade in overlay
        tl.fromTo(overlayRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.3 }
        )

        //animate line growing
        .fromTo(lineRef.current,
            { width: "0%" },
            { width: "60%", duration: 0.6, ease: "power2.out" }
        )

        // slide in main title
        .fromTo(textRef.current,
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }
        )

        // fade in subtext
        .fromTo(subtextRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
        )

        // hold for a moment
        .to({}, { duration: 1.5 })

        // slide entire overlay up and out
        .to(overlayRef.current,
            {
                y: "-100%",
                duration: 0.8,
                ease: "power4.inOut",
                onComplete: () => {
                    if (overlayRef.current) {
                        overlayRef.current.style.display = "none";
                    }
                }
            }
        );

    }, []);

    return (
        <div ref={overlayRef} style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "#0a0a0a",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            gap: "16px"
        }}>
            <div ref={lineRef} style={{
                height: "2px",
                backgroundColor: "gold",
                borderRadius: "2px",
                marginBottom: "10px"
            }} />

            <h1 ref={textRef} style={{
                color: "gold",
                fontSize: "clamp(28px, 5vw, 56px)",
                fontFamily: "system-ui, sans-serif",
                fontWeight: 600,
                letterSpacing: "6px",
                wordSpacing: "4px",
                opacity: 0
            }}>
                Finance Dashboard
            </h1>

            <p ref={subtextRef} style={{
                color: "rgba(255,215,0,0.5)",
                fontSize: "clamp(12px, 2vw, 16px)",
                letterSpacing: "4px",
                fontFamily: "system-ui, sans-serif",
                opacity: 0
            }}>
                Track. Analyze. Grow.
            </p>
        </div>
    );
}

export default Entry;