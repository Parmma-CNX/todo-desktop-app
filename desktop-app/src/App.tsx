import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState<string>('')
  const [pingResult, setPingResult] = useState<string>('')
  const [versions, setVersions] = useState<{
    node: string
    chrome: string
    electron: string
  } | null>(null)
  const [fileContent, setFileContent] = useState<string>('')
  const [filePath, setFilePath] = useState<string>('')
  const [fileResult, setFileResult] = useState<string>('')

  useEffect(() => {
    // Listen for messages from main process
    if (window.electronAPI) {
      window.electronAPI.onMessage((msg: string) => {
        setMessage(msg)
      })

      // Get version information
      setVersions(window.electronAPI.versions)
    }
  }, [])

  const handlePing = async () => {
    console.log('Button clicked!')
    console.log('electronAPI exists:', !!window.electronAPI)

    if (window.electronAPI) {
      console.log('Calling ping...')
      try {
        const result = await window.electronAPI.ping()
        console.log('Ping result:', result)
        setPingResult(result)
      } catch (error) {
        console.error('Ping error:', error)
        setPingResult('Error: ' + error)
      }
    } else {
      console.error('electronAPI not available!')
      setPingResult('Error: electronAPI not available')
    }
  }

  const handleReadFile = async () => {
    if (!filePath) {
      setFileResult('Please enter a file path')
      return
    }

    try {
      const result = await window.electronAPI.readFile(filePath)
      if (result.success) {
        setFileContent(result.content || '')
        setFileResult('✅ File read successfully!')
      } else {
        setFileResult(`❌ Error: ${result.error}`)
      }
    } catch (error) {
      setFileResult(`❌ Error: ${error}`)
    }
  }

  const handleWriteFile = async () => {
    if (!filePath) {
      setFileResult('Please enter a file path')
      return
    }

    try {
      const result = await window.electronAPI.writeFile(filePath, fileContent)
      if (result.success) {
        setFileResult('✅ File written successfully!')
      } else {
        setFileResult(`❌ Error: ${result.error}`)
      }
    } catch (error) {
      setFileResult(`❌ Error: ${error}`)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚀 Modern Desktop Application</h1>
        <p className="subtitle">Built with Electron, React & TypeScript</p>
      </header>

      <main className="app-content">
        <section className="card">
          <h2>Welcome to Your Desktop App</h2>
          <p>
            This is a modern, cross-platform desktop application built with the
            latest technologies.
          </p>
        </section>

        <section className="card">
          <h3>IPC Communication Test</h3>
          <button onClick={handlePing} className="button">
            Send Ping to Main Process
          </button>
          {pingResult && <p className="result">Response: {pingResult}</p>}
        </section>

        <section className="card">
          <h3>Main Process Message</h3>
          {message && <p className="result">Received: {message}</p>}
        </section>

        {versions && (
          <section className="card info-card">
            <h3>Environment Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <strong>Node:</strong> <span>{versions.node}</span>
              </div>
              <div className="info-item">
                <strong>Chrome:</strong> <span>{versions.chrome}</span>
              </div>
              <div className="info-item">
                <strong>Electron:</strong> <span>{versions.electron}</span>
              </div>
              <div className="info-item">
                <strong>Platform:</strong>{' '}
                <span>{window.electronAPI?.platform}</span>
              </div>
            </div>
          </section>
        )}

        <section className="card features">
          <h3>Features</h3>
          <ul>
            <li>⚡ Fast development with Vite</li>
            <li>🎨 Modern React with Hooks</li>
            <li>📘 Full TypeScript support</li>
            <li>🔄 Hot Module Replacement</li>
            <li>📦 Easy packaging and distribution</li>
            <li>🔐 Secure IPC communication</li>
          </ul>
        </section>

        <section className="card">
          <h3>📁 File System Operations</h3>
          <div style={{ marginBottom: '1rem' }}>
            <input
              type="text"
              placeholder="Enter file path (e.g., C:\\test.txt)"
              value={filePath}
              onChange={e => setFilePath(e.target.value)}
              style={{
                width: '100%',
                padding: '0.8rem',
                fontSize: '1rem',
                borderRadius: '8px',
                border: '1px solid #ddd',
                marginBottom: '1rem',
              }}
            />
            <textarea
              placeholder="File content"
              value={fileContent}
              onChange={e => setFileContent(e.target.value)}
              rows={6}
              style={{
                width: '100%',
                padding: '0.8rem',
                fontSize: '1rem',
                borderRadius: '8px',
                border: '1px solid #ddd',
                fontFamily: 'Courier New, monospace',
                marginBottom: '1rem',
              }}
            />
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button onClick={handleReadFile} className="button">
                📖 Read File
              </button>
              <button onClick={handleWriteFile} className="button">
                💾 Write File
              </button>
            </div>
            {fileResult && <p className="result">{fileResult}</p>}
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>Modern Desktop App © 2025</p>
      </footer>
    </div>
  )
}

export default App
