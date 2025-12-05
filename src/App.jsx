import LiquidEther from './components/LiquidEther'
import CircularText from './components/CircularText'
import BlurText from "./components/BlurText"
import GradientText from './components/GradientText'
import RegistrationForm from './components/RegistrationForm'
import { color } from 'framer-motion'
export default function App() {
  function handleAnimationComplete() {
    console.log("Animation finished!");
  }
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <LiquidEther
        colors={['#000000', '#0000FF', '#00FFFF']}
        mouseForce={20}
        cursorSize={100}
        isViscous={false}
        viscous={30}
        iterationsViscous={32}
        iterationsPoisson={32}
        resolution={0.5}
        isBounce={false}
        autoDemo={true}
        autoSpeed={0.5}
        autoIntensity={2.2}
        takeoverDuration={0.25}
        autoResumeDelay={3000}
        autoRampDuration={0.6}
      />
      <div
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          zIndex: 999
        }}
      >
        <CircularText
          text="AND*HARISH*AND*OMKAR*"
          onHover="speedUp"
          spinDuration={20}
          className="custom-class"
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            zIndex: 10,

          }}
        />
      </div>
      <div 
          style={{
           color: "#000000ff",
           position: "absolute",
           top: "50%",
           left: "50%",
           transform: "translate(-50%, -50%)",
           zIndex: 9999,
           textAlign: "center",
           fontSize: "80px",
           fontFamily: "'Gill Sans', Calibri, Optima, sans-serif",
          }}
        >
        <BlurText
          text="WELCOME GUYS!"
          delay={150}
          animateBy="words"
          direction="top"
          className="text-6xl mb-8 font-bold text-white"
        />
        </div>
        <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
          <GradientText
            colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
            animationSpeed={3}
            showBorder={false}
            className="custom-class"
          >
            FILLOUT THIS FORM
          </GradientText>
        </div>
        <div style={{
          marginTop: "400px",
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '3px',
          borderRadius: '20px',
          background: 'linear-gradient(45deg, #7df9ff, #00aaff)',
          animation: 'gradientShift 3s ease infinite',
          maxWidth: '520px', // ← ADD THIS to limit width
          margin: '0 auto'
        }}>
          <div style={{
            padding: '30px',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '18px',
            width: '100%', // Increased from 420px
            maxWidth: '500px',
            margin: '0 auto',
          }}>
            <RegistrationForm />
          </div>
        </div>
    </div>
  )
}



