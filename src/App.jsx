import { useState } from 'react'
import './App.css'
import Modal from './Modal/modal'
import Counter from './Modal/counter'
import TextToggle from './Modal/textToggle'
import ColorSwitcher from './Modal/colorSwitcher'
import TimeButton from './Modal/timeButton'
import NameForm from './Modal/form'
import RegistrationForm from './Modal/registrationForm'
import PostForm from './Modal/postForm'
import BigModal from './Modal/bigModal'

import ToDoList from './components/toDoList'
import UserList from './components/userList'
import { DATA } from './components/UserListData'




function App() {
  const [filter, setFilter] = useState('all')

  const filteredUsers = DATA.filter(user => {
    if (filter === 'all') return true
    return user.profession === 'Chemist'
  })
  const [isOpen, setIsOpen] = useState(false)
  return (

    <>
      {/* <PostForm/>
    <RegistrationForm/>
    <NameForm/>
    <TimeButton/>
    <ColorSwitcher></ColorSwitcher>
    <TextToggle></TextToggle>
    <br />
      <Counter></Counter> */}

      <button onClick={() => setIsOpen(true)}>
        Открыть модалку
      </button>

      <BigModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Another title"
      >
        <p>Lorem ipsum dolor sit amet.</p>

      </BigModal>

      {/* <Modal title="О нас">
        <p>Наша команда разрабатывает образовательные проекты на React.</p>
      </Modal> */}


      {/* <button
        onClick={() => setFilter('chemist')}
        className="top-button">
        Выбрать только Химиков
      </button>
      <button
        onClick={() => setFilter('all')}
        className="top-button">
        Показать всех
      </button>

      <div className="person-card">
        {filteredUsers.map(data => (
          <UserList
            key={data.id}
            name={data.name}
            profession={data.profession}
          />
        ))}
      </div> */}



    </>
  )
}

export default App
