import './App.css'

function App() {
  const commitHash = typeof __COMMIT_HASH__ !== 'undefined' ? __COMMIT_HASH__ : 'unknown'

  return (
    <div className="app">
      <header className="app-header">
        <h1>SprintSampleProto</h1>
        <p className="subtitle">User Research Prototype</p>
      </header>

      <main className="app-main">
        <section className="card">
          <h2>Welcome</h2>
          <p>
            This is a starter prototype scaffold for user research sessions.
            Replace this content with your test scenarios.
          </p>
        </section>

        <section className="card">
          <h2>Build Info</h2>
          <table className="info-table">
            <tbody>
              <tr>
                <td className="label">Commit</td>
                <td><code>{commitHash}</code></td>
              </tr>
              <tr>
                <td className="label">Environment</td>
                <td><code>{import.meta.env.MODE}</code></td>
              </tr>
              <tr>
                <td className="label">App Version</td>
                <td><code>{import.meta.env.VITE_APP_VERSION || '0.0.1'}</code></td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="card">
          <h2>Test Checklist</h2>
          <ul className="checklist">
            <li>Prototype loads without errors</li>
            <li>Layout renders correctly on target device</li>
            <li>Interactive elements are reachable</li>
            <li>Session recording is active (if applicable)</li>
          </ul>
        </section>
      </main>

      <footer className="app-footer">
        <p>Internal use only &mdash; not for production</p>
      </footer>
    </div>
  )
}

export default App
