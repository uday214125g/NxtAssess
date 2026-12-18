import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const Home = () => (
  <>
    <Header />
    <div className="home-container">
      <div className="home-content">
        <div className="instructions-section">
          <h1 className="instructions-heading">Instructions</h1>
          <ol className="instructions-list">
            <li>Total Questions: 10</li>
            <li>Types of Questions: MCQs</li>
            <li>Duration: 10 Mins</li>
            <li>Marking Scheme: Every Correct response, get 1 mark</li>
            <li>All the questions will have only to be solved before the time runs out.</li>
          </ol>
          <Link to="/assessment">
            <button type="button" className="start-btn">
              Start Assessment
            </button>
          </Link>
        </div>
        <img
          src="/assessment.svg"
          alt="assessment"
          className="home-img"
        />
      </div>
    </div>
  </>
)

export default Home