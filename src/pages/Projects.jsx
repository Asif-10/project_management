import { useSelector, useDispatch } from 'react-redux'
import { addProject } from '../redux/slices/projectSlice'
import ProjectCard from '../components/ProjectCard'
import { useState } from 'react'

export default function Projects() {
  const dispatch = useDispatch()
  const projects = useSelector(state => state.projects.projects)
  const [newTitle, setNewTitle] = useState('')

  const handleAddProject = () => {
    if (newTitle.trim()) {
      dispatch(addProject(newTitle.trim()))
      setNewTitle('')
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">Projects</h2>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newTitle}
          onChange={e => setNewTitle(e.target.value)}
          placeholder="New project title"
          className="flex-1 p-2 border rounded dark:bg-gray-800 dark:border-gray-600 dark:text-white"
        />
        <button
          onClick={handleAddProject}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  )
}
