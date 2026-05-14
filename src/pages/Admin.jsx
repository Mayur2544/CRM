import Sidebar from '../components/Sidebar'

function Admin(){
  return(
    <div className="container">
      <Sidebar />
      <div className="main">
        <h1>Admin Panel</h1>

        <table className="table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Admin User</td>
              <td>Admin</td>
              <td>Active</td>
            </tr>

            <tr>
              <td>Sales Manager</td>
              <td>Manager</td>
              <td>Active</td>
            </tr>

            <tr>
              <td>Sales Executive</td>
              <td>Sales</td>
              <td>Active</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Admin