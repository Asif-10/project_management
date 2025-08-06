import { useDispatch } from 'react-redux'
import { toggleTask, editTask, deleteTask } from '../redux/slices/taskSlice'

export default function TaskItem({ task }) {
  const dispatch = useDispatch()

  const handleToggle = () => dispatch(toggleTask(task.id))

  const handleEdit = () => {
    const newTitle = prompt('Edit task title:', task.title)
    if (newTitle && newTitle.trim() !== '') {
      dispatch(editTask({ id: task.id, title: newTitle }))
    }
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      dispatch(deleteTask(task.id))
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded p-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
          className="h-4 w-4"
        />
        <span className={`text-sm ${task.completed ? 'line-through text-gray-500' : 'text-gray-800 dark:text-white'}`}>
          {task.title}
        </span>
      </div>
      <div className="flex gap-2 text-sm">
        <button onClick={handleEdit} className="text-blue-500 hover:underline">Edit</button>
        <button onClick={handleDelete} className="text-red-500 hover:underline">Delete</button>
      </div>
    </div>
  )
}
