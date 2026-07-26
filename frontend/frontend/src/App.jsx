import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function App() {
  const [users, setUsers] = useState([])
  const [formdata, setFormData] = useState({
    name: "",
    email: "",
    age: ""
  })
  const [editId, setEditId] = useState(null);

  const API = 'http://localhost:3000/api/users'

  useEffect(() => {
    fetchUsers();
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await axios.get(API);
      setUsers(response.data.data);
    } catch (error) {
      console.log("Error while fetching data from API" + error.message);
    }
  }

  const handleChange = async (e) => {
    setFormData({ ...formdata, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, formdata);
        setEditId(null);
      } else {
        await axios.post(API, formdata);
      }
      setFormData({ name: "", age: "", email: "" })
      fetchUsers()
    } catch (e) {
      alert(e.response?.data?.message || 'something want wrong')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure ? ")) {
      try {
        await axios.delete(`${API}/${id}`);
        fetchUsers();
      } catch (error) {
        console.log("something want wrong while delete data" + error.message);
      }
    }
  }

  const handleEdit = (user) => {
    setEditId(user._id)
    setFormData({ name: user.name, email: user.email, age: user.age });
  }

  return (
    <div>
      <h2 className='text-3xl mt-4 font-bold'>Express + MongoDB + React Crud Operation</h2>
      <form onSubmit={handleSubmit} className='text-xl font-semibold mt-2 '>
        <h3 className='text-2xl'>{editId ? 'Edit User' : 'Add New User'}</h3>
        <label htmlFor="name" className=''>Name : </label>
        <input type="text"
          name='name'
          id='name'
          value={formdata.name}
          placeholder='Enter Full Name'
          onChange={handleChange}
          required
          className='mt-2 border-2 border-gray-500 rounded-xl outline-gray-400'
        />
        <br />
        <label htmlFor="email">Email : </label>
        <input type="email"
          name='email'
          id='email'
          placeholder='Enter Email ID'
          value={formdata.email}
          onChange={handleChange}
          required
          className='mt-2 border-2 ml-2 border-gray-500 rounded-xl outline-gray-400'
        />
        <br />
        <label htmlFor="age">Age : </label>
        <input type="number"
          placeholder='Enter Age'
          name='age'
          id='name'
          value={formdata.age}
          onChange={handleChange}
          required
          className='mt-2 border-2 border-gray-500 rounded-xl ml-4 outline-gray-400'
        />
        <br />
        <button type='submit' className='mt-2  border-2 border-gray-500 rounded-xl bg-purple-500 outline-gray-400 p-2 text-gray-200 hover:bg-yellow-500 hover:scale-110'>{editId ? 'Update User' : "Add User"}</button>
      </form>

      <h3 className='mt-4 text-3xl text-yellow-800'>Users Data List ⬇️</h3>
      <div className='bg-gray-400 mt-2 border border-yellow-200 rounded-4xl '>
        <div className='grid grid-cols-2 gap-y-8'>
          
          
          {users.length === 0 ? <p>No user found</p> : null}
          {users.map((user) => (
            <div key={user._id} className='bg-g'>
              <div className='text-2xl'>
                Name : {user.name}
                
                  <br />
                  Age : {user.age} year
                  <br />

                  Email : {user.email}
                
                <div className='flex gap-8 ml-48'>
                  <button className='bg-purple-400 border-2  rounded-xl p-0.5 outline-gray-200 border-gray-500  hover:bg-yellow-500 hover:scale-110' onClick={() => handleEdit(user)}>Edit</button>
                  <button className='bg-purple-400 border-2  rounded-xl p-0.5 outline-gray-200 border-gray-500  hover:bg-yellow-500 hover:scale-110' onClick={() => handleDelete(user._id)}>Delete</button>
                  
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
