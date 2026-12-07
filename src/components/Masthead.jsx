export default function Masthead({ reduced }) {
  const letters = "SHANMUKH".split("");

  return (
    <div className="masthead">
      <div className="wrap masthead-inner">
        <img
          className="masthead-logo"
          src="/assets/logo.jpg"
          alt="Shanmukh Graphics & Prints logo"
        />
        <div className="masthead-text">
          <p className="name">
            {reduced
              ? "SHANMUKH"
              : letters.map((ch, i) => (
                  <span key={i} style={{ "--i": i }}>
                    {ch}
                  </span>
                ))}
          </p>
          <p className="sub">Graphics &amp; Prints</p>
        </div>
      </div>
    </div>
  );
}
