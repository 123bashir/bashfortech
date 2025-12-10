import "./Preloader.scss"
import React, { useEffect, useState } from 'react'
import { useUtils } from "/src/helpers/utils.js"
import { useScheduler } from "/src/helpers/scheduler.js"

const Status = {
    ANIMATING: "animating",
    SHOWN: "shown",
    HIDING: "hiding",
    HIDDEN: "hidden"
}

const SCHEDULER_TAG = 'fs-loader'

function Preloader({ children }) {
    const utils = useUtils()
    const scheduler = useScheduler()

    const [visible, setVisible] = useState(false)
    const [didLoadSvg, setDidLoadSvg] = useState(false)
    const [settings, setSettings] = useState(null)
    const [spinnerClass, setSpinnerClass] = useState('spinner-hidden')
    const [contentInfoClass, setContentInfoClass] = useState('loader-content-info-hidden')
    const [status, setStatus] = useState(Status.ANIMATING)

    const title = settings?.preloader.title || ''
    const subtitle = settings?.preloader.subtitle || ''

    useEffect(() => {
        const settingsPath = utils.resolvePath('/data/settings.json')
        fetch(settingsPath).then(r => r.json()).then(json => {
            setSettings(json)
        })
    }, [])

    useEffect(() => {
        if (!settings)
            return

        const preloaderEnabled = settings['preloader'].enabled
        setVisible(preloaderEnabled)

        if (!preloaderEnabled) {
            _skip()
            return
        }

        if (settings && didLoadSvg) {
            _tweenIn()
        }
    }, [didLoadSvg, settings])

    const _tweenIn = () => {
        scheduler.clearAllWithTag(SCHEDULER_TAG)
        setVisible(true)

        scheduler.schedule(() => {
            setSpinnerClass('')
        }, 100, SCHEDULER_TAG)

        scheduler.schedule(() => {
            setContentInfoClass('')
        }, 500, SCHEDULER_TAG)

        scheduler.schedule(() => {
            setStatus(Status.SHOWN)
            utils.addClassToBody('body-with-image')
        }, 900, SCHEDULER_TAG)

        scheduler.schedule(() => {
            _checkCompletion()
        }, 2500, SCHEDULER_TAG)
    }

    const _checkCompletion = () => {
        let timePassed = 0
        scheduler.interval(() => {
            timePassed += 0.2
            if (timePassed >= 5) {
                _hide()
                return
            }

            const imageCount = document.querySelectorAll('img')
            if (imageCount.length <= 2)
                return

            const complete = utils.didLoadAllImages()
            if (complete) {
                _hide()
            }
        }, 200, SCHEDULER_TAG)
    }

    const _hide = () => {
        scheduler.clearAllWithTag(SCHEDULER_TAG)
        setStatus(Status.HIDING)
        scheduler.schedule(() => {
            setStatus(Status.HIDDEN)
            setVisible(false)
        }, 400, SCHEDULER_TAG)
    }

    const _skip = () => {
        utils.addClassToBody('body-with-image')
        scheduler.clearAllWithTag(SCHEDULER_TAG)
        setStatus(Status.HIDDEN)
        setVisible(false)
    }

    return (
        <>
            {visible && (
                <div className={`loader loader-${status === Status.ANIMATING || status === Status.SHOWN ? 'visible' : 'hidden'}`}>
                    <div className="bubbles-container">
                        {[...Array(15)].map((_, i) => (
                            <div key={i} className="bubble" style={{
                                left: `${Math.random() * 100}%`,
                                animationDuration: `${3 + Math.random() * 5}s`,
                                animationDelay: `${Math.random() * 2}s`,
                                opacity: 0.1 + Math.random() * 0.4
                            }} />
                        ))}
                    </div>

                    <div className={`loader-content text-white`}>
                        <div className={`image-container ${spinnerClass}`}>
                            <img src={utils.resolvePath(`/images/pictures/bashne (1).jpg`)}
                                onLoad={() => { setDidLoadSvg(true) }}
                                className={`profile-loader-img`}
                                alt={`loader`} />
                        </div>

                        <div className={`loader-content-info ${contentInfoClass}`}>
                            <div className={`title-wrapper`}>
                                <h5 dangerouslySetInnerHTML={{ __html: title }} />
                            </div>

                            <p className={`opacity-50 text-4 text-center`}
                                dangerouslySetInnerHTML={{ __html: subtitle }} />
                        </div>
                    </div>
                </div>
            )}

            {status !== Status.ANIMATING && (
                <>{children}</>
            )}
        </>
    )
}

export default Preloader