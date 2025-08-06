import { useDispatch } from 'react-redux'
import { deleteProject, renameProject } from '../redux/slices/projectSlice'

export default function ProjectCard({ project }) {
  const dispatch = useDispatch()

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this project?')) {
      dispatch(deleteProject(project.id))
    }
  }

  const handleRename = () => {
    const newTitle = prompt('New title:', project.title)
    if (newTitle && newTitle.trim() !== '') {
      dispatch(renameProject({ id: project.id, title: newTitle }))
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 p-4 rounded shadow-sm">
      <h3 className="text-lg font-medium text-gray-800 dark:text-white">{project.title}</h3>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Created: {new Date(project.createdAt).toLocaleString()}
      </p>
      <div className="mt-2 flex gap-2">
        <button
          onClick={handleRename}
          className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
        >
          Rename
        </button>
        <button
          onClick={handleDelete}
          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  )
}
