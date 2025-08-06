import { useSelector, useDispatch } from 'react-redux'
import { addTask } from '../redux/slices/taskSlice'
import TaskItem from '../components/TaskItem'
import { useState } from 'react'

export default function Tasks() {
  const dispatch = useDispatch()
  const tasks = useSelector(state => state.tasks.tasks)
  const projects = useSelector(state => state.projects.projects)

  const [title, setTitle] = useState('')
  const [projectId, setProjectId] = useState(projects[0]?.id || '')

  const handleAddTask = () => {
    if (title.trim() && projectId) {
      dispatch(addTask({ title: title.trim(), projectId }))
      setTitle('')
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">Tasks</h2>

      <div className="flex flex-col sm:flex-row gap-2 mb-6">
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Task title"
          className="flex-1 p-2 border rounded dark:bg-gray-800 dark:border-gray-600 dark:text-white"
        />
        <select
          value={projectId}
          onChange={e => setProjectId(e.target.value)}
          className="p-2 border rounded dark:bg-gray-800 dark:border-gray-600 dark:text-white"
        >
          {projects.map(project => (
            <option key={project.id} value={project.id}>{project.title}</option>
          ))}
        </select>
        <button
          onClick={handleAddTask}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Add Task
        </button>
      </div>

      <div className="space-y-4">
        {tasks.map(task => (
          <TaskItem key={task.id} task={task} />
        ))}
      </div>
    </div>
  )
}
