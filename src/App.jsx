import { useRef } from "react"
import './index.css'

function App() {
  const videoRef = useRef(null)
  const playVideo = () => {
    videoRef.current.play()
  }
  const pauseVideo = () => {
    videoRef.current.pause()
  }
  const restartVideo = () => {
    videoRef.current.currentTime = 0
    videoRef.current.play()
  }

  return (
    <div style={{ textAlign: "center", marginTop: "45px" }}>
      <h1>Video Player</h1>
      <video ref={videoRef} width="900" height="450">
        <source src="/Pocket_Watch_a32___15s___4k_res.mp4" type="video/mp4" />
      </video>
      <div className="btns" >
        <button  onClick={playVideo}>Play</button>
        <button onClick={pauseVideo}>Pause</button>
        <button onClick={restartVideo}>Restart</button>
      </div>
    </div>
  )
}

export default App