import { useEffect } from 'react'
import './BigModal.css'

function BigModal({ isOpen, onClose, title, children }) {
    useEffect(() => {
        if (!isOpen) return

        function handleKeyDown(e) {
            if (e.key === 'Escape') {
                onClose()
            }
        }

        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen, onClose])

    if (!isOpen) return null

    return (
        <div className="bigmodal-overlay" onClick={onClose}>
            <div
                className="bigmodal"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className="bigmodal-close"
                    onClick={onClose}
                >
                    ✕
                </button>

                <h2 className="bigmodal-title">{title}</h2>

                <div className="bigmodal-content">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default BigModal
