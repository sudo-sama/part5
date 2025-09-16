import { useState, useEffect, useRef } from 'react'
import Note from './components/Note'
import Notification from './components/Notification'
import Footer from './components/Footer'
import notesService from './services/notes'
import loginService from './services/login'
import Togglable from './components/Togglable'
import NoteForm from './components/NoteForm'

const LoginForm = ({
  handleSubmit,
  handleUsernameChange,
  handlePasswordChange,
  username,
  password
}) => {
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          username
          <input
            type='text'
            value={username}
            onChange={handleUsernameChange}
          />
        </label>
      </div>
      <div>
        <label>
          password
          <input
            type='text'
            value={password}
            onChange={handlePasswordChange}
          />
        </label>
      </div>
      <button type='submit'>login</button>
    </form>
  )
}

const App = () => {
  const [notes, setNotes] = useState([])
  const [showAll, setShowAll] = useState(true)
  const [errorMessage, setErrorMessage] = useState(null)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)

  const noteFormRef = useRef()

  const saveNote = note => {
    notesService
      .create(note)
      .then(createdNote => {
        setNotes(notes.concat(createdNote))
        noteFormRef.current.toggleVisibility()
      })
  }

  const notesToShow = showAll ? notes : notes.filter(note => note.important == true)

  useEffect(() => {
    const loggedNoteAppUserJson = window.localStorage.getItem('loggedNoteAppUser')
    if (loggedNoteAppUserJson) {
      const loggedUser = JSON.parse(loggedNoteAppUserJson)
      setUser(loggedUser)
      notesService.setToken(loggedUser.token)
    }
  }, [])

  useEffect(() => {
    notesService.getAll().then(initialNotes => setNotes(initialNotes))
  }, [])

  const onToggleImportance = id => {
    const note = notes.find(n => n.id === id)
    const updateNote = { ...note, important: !note.important }
    notesService
      .update(updateNote)
      .then(updatedNote => {
        setNotes(notes.map(n => n.id !== id ? n : updatedNote))
      }).catch(error => {
        setErrorMessage(`Note with id: ${id} already deleted from server`)
        setTimeout(() => setErrorMessage(null), 5000)
        setNotes(notes.filter(n => n.id !== id))
      })
  }

  const handleLogin = async e => {
    e.preventDefault()
    try {
      const user = await loginService.login({ username, password })
      window.localStorage.setItem('loggedNoteAppUser', JSON.stringify(user))
      notesService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
    }
    catch (error) {
      console.log(error)
      setErrorMessage('Wrong credentials!')
      setTimeout(() => setErrorMessage(null), 5000)
    }
  }

  const loginForm = () => {
    return (
      <Togglable buttonLabel='login'>
        <LoginForm
            handleSubmit={handleLogin}
            handleUsernameChange={e => setUsername(e.target.value)}
            handlePasswordChange={e => setPassword(e.target.value)}
            username={username}
            password={password}
          />
      </Togglable>
    )
  }

  const noteForm = () => {
    return (
      <Togglable buttonLabel='new note' ref={noteFormRef}>
        <NoteForm createNote={saveNote} />
      </Togglable>
    )
  }

  return (
    <div>
      <h1>Notes App</h1>
      <Notification message={errorMessage} />

      {!user && loginForm()}
      {user &&
        (<div>
          <p>{user.name} is logged in</p>
          {noteForm()}
        </div>
        )}

      <button onClick={() => setShowAll(!showAll)}>
        show {showAll ? "Important" : "All"}
      </button>
      <ul>
        {notesToShow.map(note => <Note key={note.id} note={note} onToggleImportance={onToggleImportance} />)}
      </ul>
      <Footer />
    </div>
  )
}

export default App