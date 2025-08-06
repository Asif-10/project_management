import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  tasks: []
}

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      reducer: (state, action) => {
        state.tasks.push(action.payload)
      },
      prepare: ({ title, projectId }) => ({
        payload: {
          id: nanoid(),
          title,
          projectId,
          completed: false,
          createdAt: new Date().toISOString(),
        }
      })
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload)
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find(task => task.id === action.payload)
      if (task) {
        task.completed = !task.completed
      }
    },
    editTask: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload.id)
      if (task) {
        task.title = action.payload.title
      }
    }
  }
})

export const { addTask, deleteTask, toggleTask, editTask } = taskSlice.actions
export default taskSlice.reducer
