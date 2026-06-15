import { Layout } from "antd";
import { HomeOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Header } = Layout;

function Navbar() {
  const navigate = useNavigate();

  return (
    <Header
      style={{
        background: "#1d2125",
        padding: 10,
      }}
      className="relative flex items-center justify-center border-b border-[#2c333a]"
    >
      <button
        onClick={() => navigate("/boards")}
        className="absolute left-6 flex items-center gap-2 rounded-lg px-3 py-2 text-white hover:bg-[#2c333a]"
      >
        <HomeOutlined />
        <span>Boards</span>
      </button>

      <h1 className="m-0 text-2xl font-bold text-white">
        Trello
      </h1>
    </Header>
  );
}

export default Navbar;