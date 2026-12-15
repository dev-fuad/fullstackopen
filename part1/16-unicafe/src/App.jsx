import { useState } from "react"

const Button = ({name, setFeedback}) => (
  <button
    onClick={() => setFeedback((feedback) => feedback + 1)}>
    {name}
  </button>
)

const StatisticLine = ({name, value}) => (
  <tr>
    <td>{name}</td>
    <td>{value}</td>
  </tr>
)

const Statistics = ({good, neutral, bad}) => {
  const total = good + neutral + bad

  if (total === 0) {
    return (
      <>
        <h2>Statistics</h2>
        <p>No feedback given</p>
      </>
    )
  }

  const average = (good - bad) / total
  const positive = (good * 100) / total

  return (
    <>
      <h2>Statistics</h2>
      <table>
        <tbody>
          <StatisticLine name="Good" value={good} />
          <StatisticLine name="Neutral" value={neutral} />
          <StatisticLine name="Bad" value={bad} />
          <StatisticLine name="all" value={total} />
          <StatisticLine name="Average" value={average ? average : 0} />
          <StatisticLine name="Positive" value={positive ? `${positive}%` : 0} />
        </tbody>
      </table>
    </>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h2>Give feedback</h2>
      <Button name="Good" setFeedback={setGood} />
      <Button name="Neutral" setFeedback={setNeutral} />
      <Button name="Bad" setFeedback={setBad} />

      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App
