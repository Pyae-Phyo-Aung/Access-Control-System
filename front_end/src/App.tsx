import React from 'react'
import { useState } from 'react'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Logout from './components/Logout'
import UserCreate from './components/users/UserCreate'
import UserUpdate from './components/users/UserUpdate'
import Module from './components/modules/Module'
import ModuleUpdate from './components/modules/ModuleUpdate'
import GroupUpdate from './components/groups/GroupUpdate'
import Group from './components/groups/Group'
import Role from './components/roles/Role'
import RoleUpdate from './components/roles/RoleUpdate'
import User from './components/users/User'

const App = () => {
  const [refresh, setRefresh] = useState(false);
  return (
    <div className="App flex min-h-screen">
      <BrowserRouter>
        <Navigation />
        <main className="flex-1 p-8">
          <Routes>
            <Route path='/' element={<Dashboard/>} />
            
            {/*users routes */}
            <Route path='/users' element={<User />} />
            <Route path='/usercreate' element={<UserCreate onUserAdded={() => setRefresh(!refresh)} />} />
            <Route path='/userupdate' element={<UserUpdate />} />

            {/*role routes */}
            <Route path='/roles' element={<Role />} />
            <Route path='/roleupdate/:id' element={<RoleUpdate />} />

            {/*group routes */}
            <Route path='/groups' element={<Group onGroupAdded={() => setRefresh(!refresh)} />} />
            <Route path='/groupupdate/:id' element={<GroupUpdate />} />
            
            {/*module routes */}
            <Route path='/modules' element={<Module />} />
            <Route path='/moduleupdate/:id' element={<ModuleUpdate />} />
            
            <Route path='/login' element={<Login />} />
            <Route path='/logout' element={<Logout/>} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  )
}

export default App
