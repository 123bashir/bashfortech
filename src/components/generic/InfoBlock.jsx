import "./InfoBlock.scss"
import React from 'react'
import { useUtils } from "/src/helpers/utils.js"
import ImageView from "/src/components/generic/ImageView.jsx"
import FaIcon from "/src/components/generic/FaIcon.jsx"

const utils = useUtils()

function InfoBlock({ img, faIcon, faIconColors, html }) {
    return (
        <div className={`info-block`}>
            {(img || faIcon) && (
                <InfoBlockImageCol img={img} fallbackIcon={faIcon} fallbackIconColors={faIconColors} />
            )}

            <InfoBlockTextCol html={html} />
        </div>
    )
}

function InfoBlockImageCol({ img, fallbackIcon, fallbackIconColors }) {
    return (
        <div className={`info-block-image-col`}>
            {img && (
                <div className="profile-bubble-wrapper" style={{ position: 'relative' }}>
                    <div className="bubbles-mini-container" style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, pointerEvents: 'none', zIndex: 0 }}>
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="bubble-mini" style={{
                                position: 'absolute',
                                bottom: '-10px',
                                width: '8px',
                                height: '8px',
                                background: 'rgba(0, 212, 255, 0.4)',
                                borderRadius: '50%',
                                left: `${Math.random() * 100}%`,
                                animation: `rise-mini ${2 + Math.random() * 3}s infinite ease-in-out`,
                                animationDelay: `${Math.random() * 2}s`
                            }} />
                        ))}
                    </div>
                    <div className="img-round-container" style={{
                        position: 'relative',
                        zIndex: 1,
                        borderRadius: '50%',
                        overflow: 'hidden',
                        border: '3px solid rgba(0, 212, 255, 0.3)',
                        boxShadow: '0 0 15px rgba(0, 212, 255, 0.2)',
                        aspectRatio: '1/1',
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#000'
                    }}>
                        <ImageView src={img} alt={`logo`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <style>{`
                        @keyframes rise-mini {
                            0% { bottom: -10px; transform: translateX(0); opacity: 0; }
                            50% { opacity: 1; }
                            100% { bottom: 100%; transform: translateX(-10px); opacity: 0; }
                        }
                    `}</style>
                </div>
            )}
            {!img && (
                <FaIcon iconName={fallbackIcon}
                    className={`display-6`}
                    colors={fallbackIconColors} />
            )}
        </div>
    )
}

function InfoBlockTextCol({ html }) {
    return (
        <div className={`info-block-text-col`}>
            <span className={`text-4`} dangerouslySetInnerHTML={{
                __html: utils.parseJsonText(html)
            }} />
        </div>
    )
}

export default InfoBlock