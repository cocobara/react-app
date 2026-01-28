import { useState } from 'react'
import reactLogo from './assets/react.svg'
import Video from './Video/video'
import { VIDEOS } from './videos'
import './App.css'

function App() {
  return (
    <>
      <div className='video-container'>
        {/* <Video title="Видео 2" channelName="bestPract" img={reactLogo}/> */}
        {VIDEOS.map((video) => {
          return (<Video
          key={video.id}
            title={video.title}
            channelName={video.channelName}
            img={video.img}
          />)
        })}
      </div>
    </>
  )
}

export default App
