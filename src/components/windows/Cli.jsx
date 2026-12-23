
import React from 'react'
import MacWindow from './MacWindow'
import TerminalModule from 'react-console-emulator'
import projects from '../../assets/github.json'
import './cli.scss'

const Terminal = TerminalModule.default

const projectNames = projects.map(({ title }) => `• ${title}`).join('\n')
const skills = [...new Set(projects.flatMap(({ tags }) => tags))].join(', ')

const commands = {
  about: {
    description: 'Learn a little about Ritesh.',
    usage: 'about',
    fn: () => 'Hi, I’m Ritesh Hiranwar. Welcome to my interactive portfolio. Explore my projects, skills, and resume using the windows around you.',
  },
  projects: {
    description: 'List featured projects.',
    usage: 'projects',
    fn: () => `Featured projects:\n${projectNames}`,
  },
  skills: {
    description: 'Show technologies used across featured projects.',
    usage: 'skills',
    fn: () => `Technologies: ${skills}`,
  },
  contact: {
    description: 'Find ways to get in touch.',
    usage: 'contact',
    fn: () => 'Open the portfolio’s profile links or resume to find contact details.',
  },
  echo: {
    description: 'Print a passed message.',
    usage: 'echo <message>',
    fn: (...args) => args.join(' '),
  },
}

const Cli = ({windowName,  setWindowsState}) => {
  return (
    <MacWindow windowName = {windowName}  setWindowsState = {setWindowsState}>
      <div className="cli-window">
        <Terminal
          commands={commands}
          welcomeMessage={'Welcome to Ritesh’s portfolio terminal!\nType “help” to see all available commands.'}
          promptLabel="riteshHiranwar:~$"
          promptLabelStyle = {{ color: '#00ff00'}}
        />
      </div>
    </MacWindow>
  )
}

export default Cli
