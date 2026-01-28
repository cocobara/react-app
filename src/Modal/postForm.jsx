import { useState, useId } from "react";

function PostForm() {
  const id = useId()

  const [text, setText] = useState('')
  const [status, setStatus] = useState('idle') 
  // idle | draft | publishing | success | error

  const saveDraft = () => {
    if (!text) return
    setStatus('draft')
  }

  const publishPost = () => {
    if (!text) return

    setStatus('publishing')

    setTimeout(() => {
      const isError = Math.random() < 0.3

      if (isError) {
        setStatus('error')
      } else {
        setStatus('success')
      }
    }, 1500)
  }

  const resetForm = () => {
    setText('')
    setStatus('idle')
  }

  const isPublished = status === 'success'

  return (
    <div>
      <label htmlFor={id}>Текст поста</label>
      <textarea
        id={id}
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isPublished}
      />

      <div>
        <button onClick={saveDraft}>Сохранить как черновик</button>
        <button onClick={publishPost}>Опубликовать</button>
        <button onClick={resetForm}>Сбросить</button>
      </div>

      <p>
        {status === 'idle' && 'Введите текст поста'}
        {status === 'draft' && 'Черновик сохранён'}
        {status === 'publishing' && 'Публикация...'}
        {status === 'success' && 'Пост опубликован'}
        {status === 'error' && 'Ошибка публикации'}
      </p>
    </div>
  )
}

export default PostForm
