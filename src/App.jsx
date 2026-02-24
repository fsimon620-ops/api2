import './App.css'
import { useState } from 'react'
import axios from 'axios'

function App() {

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)

  const API_URL = "api/lesson"

  const fetchLessons = async () => {
    setLoading(true)

    try {
      const response = await axios.get(API_URL)
      setData(response.data)
      console.log('Successfully fetched data:', response.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='app'>
      <button onClick={fetchLessons}>
        {loading ? 'LOADING...' : 'FETCH LESSONS'}
      </button>

      {data && data.map((lesson) => (
        <div key={lesson.id} className="lesson-card">
          <div className="lesson-header">
            <h1 className="lesson-title">{lesson.title}</h1>
            <span className={`difficulty-badge ${lesson.difficulty}`}>
              {lesson.difficulty}
            </span>
          </div>

          <div className="lesson-content">
            <h2>Overview</h2>
            <p className="content-text">{lesson.content}</p>
          </div>

          <div className="code-section">
            <h2>Code Example</h2>
            <pre><code>{lesson.code_example}</code></pre>
          </div>

          <div className="key-concepts">
            <h2>Key Concepts</h2>
            <div className="concepts-grid">
              {lesson.key_concepts?.map((concept, index) => (
                <span key={index} className="concept-tag">
                  {concept}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}

    </div>
  )
}

export default App