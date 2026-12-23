import React, { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import MacWindow from './MacWindow'
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import "./note.scss"


const Note = ({windowName,  setWindowsState}) => {

    const [MarkDown, setMarkDown] = useState(null)

    useEffect(() => {
        fetch("/note.txt")
        .then(res => res.text())
        .then(text => setMarkDown(text))
    }, [])
  return (
    <MacWindow windowName = {windowName}   setWindowsState={setWindowsState}>
        <div className="note-window">
            {MarkDown ? <SyntaxHighlighter language='typescript' style={atelierDuneDark}>{MarkDown}</SyntaxHighlighter> : <p>Loading..</p>}
        </div>
    </MacWindow>
  )
}

export default Note