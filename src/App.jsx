
import { Layout } from "antd";
import Navbar from "./components/Navbar";
import BoardsPage from "./pages/BoardsPage";

const { Content } = Layout;

function App() {
  return (
    <Layout
      className="min-h-screen bg-[#1d2125]"
    >
      <Navbar />

      <Content
        className="min-h-screen bg-[#1d2125] p-10"
      >
        <BoardsPage />
      </Content>
    </Layout>
  );
}

export default App;