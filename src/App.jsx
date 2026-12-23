import React, { useState } from "react";
import "./app.scss";
import Dock from "./components/dock";
import Nav from "./components/Nav";
import Github from "./components/windows/github";
import Note from "./components/windows/Note";
import Resume from "./components/windows/Resume";
import Music from "./components/windows/Music";
import Cli from "./components/windows/Cli";





const App = () => {

  const [windowsState, setWindowsState] = useState({
    github: false,
    note: false,
    music: false,
    spotify: false,
    cli: false
  })

  return (
    <main>
      <Nav />
      <Dock windowsState={windowsState} setWindowsState={setWindowsState}/>
      {windowsState.github && <Github windowName = "github"   setWindowsState={setWindowsState}/>}
      {windowsState.note && <Note windowName = "note"   setWindowsState={setWindowsState}/>}
      {windowsState.resume && <Resume windowName = "resume"  setWindowsState={setWindowsState}/>}
      {windowsState.music && <Music windowName = "music"  setWindowsState={setWindowsState}/>}
      {windowsState.cli && <Cli windowName = "cli"   setWindowsState={setWindowsState}/>}
    </main>
  );
};

export default App;
