import Sidebar from '../components/Sidebar'

function Sales(){
  return(
    <div className="container">
      <Sidebar />
      <div className="main">
        <h1>Sales Pipeline</h1>

        <div className="cards">
          <div className="card">
            <h3>Prospect</h3>
            <p>15 Deals</p>
          </div>

          <div className="card">
            <h3>Qualified</h3>
            <p>10 Deals</p>
          </div>

          <div className="card">
            <h3>Proposal</h3>
            <p>7 Deals</p>
          </div>

          <div className="card">
            <h3>Closed</h3>
            <p>$50,000 Revenue</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sales