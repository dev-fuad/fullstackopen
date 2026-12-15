import { useState } from 'react'

const getRandomNumber = (max) => Math.floor(Math.random() * max)

const Anecdote = ({anecdote, votes}) => (
  <>
    <p>{anecdote}</p>
    <p>has {votes} votes</p>
  </>
)

const TopVotedAnecdote = ({anecdote, votes}) => {
  if (votes <= 0) {
    return null
  }

  return (
    <>
      <h2>Anecdote with most votes</h2>
      <Anecdote anecdote={anecdote} votes={votes} />
    </>
  )
}

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const [selected, setSelected] = useState(getRandomNumber(anecdotes.length))
  const [votes, setVotes] = useState({})

  const onNextClick = () => {
    // const randomNumber = getRandomNumber(anecdotes.length)
    // often generate same random number as current
    // making it look like nothing happened
    let randomNumber = selected
    while (randomNumber === selected) {
      randomNumber = getRandomNumber(anecdotes.length)
    }

    console.log(randomNumber)
    setSelected(randomNumber)
  }

  const onVoteClick = () => {
    const updatedVotes = (votes[selected] ?? 0) + 1
    setVotes({ ...votes, [selected]: updatedVotes })
  }

  const mostVotes = Object.entries(votes)
    .reduce((max, vote) => (vote[1] ?? 0) > max[1] ? vote : max, [-1, -1])

  return (
    <div>
      <h2>Anecdote of the day</h2>
      <Anecdote anecdote={anecdotes[selected]} votes={votes[selected] ?? 0} />
      <button onClick={onVoteClick}>Vote</button>
      <button onClick={onNextClick}>Next anecdote</button>

      <TopVotedAnecdote anecdote={anecdotes[mostVotes[0]]} votes={mostVotes[1]} />
    </div>
  )
}

export default App
