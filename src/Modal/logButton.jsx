function CustomButton() {
  const handleClick=()=>{
    console.log('Кнопка была нажата')
  }
  return (
    <button onClick={handleClick}>
      Нажми на меня
    </button>
  )
}

export default Button