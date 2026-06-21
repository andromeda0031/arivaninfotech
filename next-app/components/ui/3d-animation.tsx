'use client';

import React, { useEffect, useRef } from 'react';
import './3d-animation.css';

type PoemAnimationProps = {
    poemHTML: string;
    backgroundImageUrl: string;
    boyImageUrl?: string;
    floorLinks?: Array<{
        label: string;
        href: string;
    }>;
    children?: React.ReactNode;
};

/**
 * Renders the 3D poem animation hero section.
 */
export const PoemAnimation = ({ poemHTML, backgroundImageUrl, boyImageUrl, floorLinks = [], children }: PoemAnimationProps) => {
    const contentRef = useRef<HTMLDivElement>(null);

    // This effect handles the responsive scaling of the animation container.
    useEffect(() => {
        function adjustContentSize() {
            if (contentRef.current) {
                const viewportWidth = window.innerWidth;
                const viewportHeight = window.innerHeight;
                const baseWidth = 1000;
                const baseHeight = 562;
                const widthScale = viewportWidth / baseWidth;
                const heightScale = viewportHeight / baseHeight;
                const scaleFactor = Math.min(Math.max(Math.max(widthScale, heightScale), 0.8), 2.6);
                contentRef.current.style.transform = `scale(${scaleFactor})`;
                contentRef.current.style.transformOrigin = "center";
            }
        }

        adjustContentSize();
        window.addEventListener("resize", adjustContentSize);
        return () => window.removeEventListener("resize", adjustContentSize);
    }, []);

    return (
        <header className="hero-section">
            <div className="container">
                <div 
                    ref={contentRef} 
                    className="content" 
                    style={{ display: 'block', width: '1000px', height: '562px' }}
                >
                    <div className="container-full">
                        <div className="animated hue"></div>
                        <img className="backgroundImage" src={backgroundImageUrl} alt="A luminous futuristic corridor" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                        {boyImageUrl ? (
                            <img className="boyImage" src={boyImageUrl} alt="" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                        ) : null}
                        {floorLinks.length > 0 ? (
                            <nav className="floor-nav" aria-label="Hero floor navigation">
                                {floorLinks.map((link) => (
                                    <a href={link.href} key={link.href}>
                                        {link.label}
                                    </a>
                                ))}
                            </nav>
                        ) : null}
                        <div className="cube-container">
                            <div className="cube">
                                <div className="face top"></div>
                                <div className="face bottom"></div>
                                <div className="face left text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                                <div className="face right text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                                <div className="face front"></div>
                                <div className="face back text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                            </div>
                        </div>

                        <div className="container-reflect">
                            <div className="cube">
                                <div className="face top"></div>
                                <div className="face bottom"></div>
                                <div className="face left text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                                <div className="face right text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                                <div className="face front"></div>
                                <div className="face back text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                            </div>
                        </div>
                    </div>
                </div>
                {children ? <div className="hero-copy">{children}</div> : null}
            </div>
        </header>
    );
};
