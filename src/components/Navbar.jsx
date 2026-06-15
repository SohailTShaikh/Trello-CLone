
import { Layout, Typography } from "antd";

const { Header } = Layout;
const { Title } = Typography;

export default function Navbar() {
  return (
    <Header
      className="flex items-center justify-center border-b border-[#2c333a] bg-[#1d2125]"
    >
      <Title
        level={3}
        style={{
          color: "white",
          margin: 0,
        }}
      >
        Trello
      </Title>
    </Header>
  );
}

