import { useState, useId } from "react";

function RegistrationForm() {
  const nameId = useId()
  const emailId = useId()
  const passwordId = useId()
  const ageId = useId()
  const cityId = useId()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    age: '',
    city: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(formData)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor={nameId}>Имя</label>
        <input
          id={nameId}
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor={emailId}>Email</label>
        <input
          id={emailId}
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor={passwordId}>Пароль</label>
        <input
          id={passwordId}
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor={ageId}>Возраст</label>
        <input
          id={ageId}
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor={cityId}>Город</label>
        <input
          id={cityId}
          type="text"
          name="city"
          value={formData.city}
          onChange={handleChange}
        />
      </div>

      <button type="submit">Зарегистрироваться</button>
    </form>
  )
}

export default RegistrationForm
