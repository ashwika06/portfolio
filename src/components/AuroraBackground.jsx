export default function AuroraBackground() {
  return (
    <>
      <div className="aurora-field" aria-hidden="true">
        <div
          className="aurora-blob aurora-a"
          style={{
            top: '-10%',
            left: '-10%',
            width: '60vw',
            height: '60vw',
            background:
              'radial-gradient(circle at 30% 30%, rgba(217,67,106,0.9), rgba(28,10,46,0) 70%)',
          }}
        />
        <div
          className="aurora-blob aurora-b"
          style={{
            top: '10%',
            right: '-15%',
            width: '55vw',
            height: '55vw',
            background:
              'radial-gradient(circle at 60% 40%, rgba(255,138,61,0.85), rgba(28,10,46,0) 70%)',
          }}
        />
        <div
          className="aurora-blob aurora-c"
          style={{
            bottom: '-20%',
            left: '15%',
            width: '65vw',
            height: '65vw',
            background:
              'radial-gradient(circle at 40% 60%, rgba(246,196,83,0.55), rgba(28,10,46,0) 70%)',
          }}
        />
        <div
          className="aurora-blob aurora-b"
          style={{
            bottom: '-10%',
            right: '5%',
            width: '40vw',
            height: '40vw',
            animationDuration: '52s',
            background:
              'radial-gradient(circle at 50% 50%, rgba(122,45,142,0.7), rgba(28,10,46,0) 70%)',
          }}
        />
      </div>
      <div className="grain-overlay" aria-hidden="true" />
    </>
  )
}
