const phrases = ['Hand-dyed', 'One of one', 'Small batch', 'No restocks', 'Dyed by Romar Caasi']

export default function Marquee() {
  const row = [...phrases, ...phrases]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((group) => (
          <div className="marquee__group" key={group}>
            {row.map((phrase, index) => (
              <span className="marquee__item" key={`${group}-${index}`}>
                {phrase}
                <span className="marquee__dot">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
