const Note = ({ note, onToggleImportance }) => {
    const lable = note.important ? "make not important" : "make important"
    return (
        <li className="note">
            your awesome note: {note.content}
            <button onClick={()=> onToggleImportance(note.id)}>{lable}</button>
        </li>
    )
}

export default Note