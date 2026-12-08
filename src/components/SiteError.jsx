export default function SiteError() {
  return (
    <main className="site-error" role="alert">
      <div className="site-error-box">
        <p className="site-error-code">503</p>
        <h1>Service Unavailable</h1>
        <p className="site-error-msg">
          This site is temporarily unavailable. Please check back later.
        </p>
      </div>
    </main>
  );
}
