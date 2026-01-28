import './Modal.css'
function Modal({title,children}){
    return(
        <div className="overlay">
            <div className="modal">
                <h2 className="modal-title">{title}</h2>
                <div className="modal-content">{children}</div>
            </div>
        </div>
    )
}
export default Modal

