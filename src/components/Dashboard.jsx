import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div>
      <h1>Dashboard</h1>

      <nav>
        <Link to="/local">Local Users</Link> |{" "}
        <Link to="/users">Users API</Link> |{" "}
        <Link to="/posts">Fake API Posts</Link>
      </nav>
    </div>
  );
};

export default Dashboard;