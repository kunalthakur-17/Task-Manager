import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import { BrowserRouter } from 'react-router-dom'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './pages/auth/Login'
import SignUp from './pages/auth/SignUp'
import Deshboard from './pages/admin/Deshboard'
import ManageUser from './pages/admin/ManageUser'
import CreateTask from './pages/admin/CreateTask'
import ManageTask from './pages/admin/ManageTask'
import PrivateRoute from './routes/PrivateRoute'
import UserDeshboard from './pages/user/UserDeshboard'
import MyTask from './pages/user/MyTask'
import TaskDetails from './pages/user/TaskDetails'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signup' element={<SignUp/>}/>
      {/* Admin Routes */}

      <Route element={<PrivateRoute allowedRoles={['admin']}></PrivateRoute>}>
        <Route path='/admin/dashboard' element={<Deshboard/>}/>
        <Route path='/admin/manage-user' element={<ManageUser/>}/>
        <Route path='/admin/create-task' element={<CreateTask/>}/>
        <Route path='/admin/manage-task' element={<ManageTask/>}/>
      </Route>

      {/* User Routes */}

      <Route element={<PrivateRoute allowedRoles={['user']}></PrivateRoute>}>
        <Route path='/user/dashboard' element={<UserDeshboard/>}/>
        <Route path='/user/my-task' element={<MyTask/>}/>
        <Route path='/user/task-details:id' element={<TaskDetails/>}/>
      </Route> 


    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
