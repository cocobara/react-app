import './UserList.css'

function UserList(props) {
    const { id, name, profession } = props

    return (
        <>
        
            <div className="person">
                <p className="name">{name}</p>
                <p className='profession'>{profession}</p>



            </div>
        </>
    )
}
export default UserList