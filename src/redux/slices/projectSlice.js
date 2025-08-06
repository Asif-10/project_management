import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  projects: [],
  selectedProjectId: null,
}

const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    addProject: {
      reducer: (state, action) => {
        state.projects.push(action.payload)
      },
      prepare: (title) => ({
        payload: {
          id: nanoid(),
          title,
          createdAt: new Date().toISOString(),
        }
      })
    },
    deleteProject: (state, action) => {
      state.projects = state.projects.filter(p => p.id !== action.payload)
    },
    selectProject: (state, action) => {
      state.selectedProjectId = action.payload
    },
    renameProject: (state, action) => {
      const project = state.projects.find(p => p.id === action.payload.id)
      if (project) {
        project.title = action.payload.title
      }
    }
  }
})

export const { addProject, deleteProject, selectProject, renameProject } = projectSlice.actions
export default projectSlice.reducer
