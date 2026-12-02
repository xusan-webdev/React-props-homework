// Javoblar: 1-B, 2-C

import "./App.css";
import Badge from "./components/Badge";
import Alert from "./components/Alert";
import UserCard from "./components/UserCard";
import Card from "./components/Card";
import Input from "./components/input";
import Button from "./components/button";

function App() {
  return (
    <>
      <Badge type="success">To'langan</Badge>
      <Badge type="warning">Kutilmoqda</Badge>
      <Badge type="danger">Bekor qilindi</Badge>
      <Badge>Yangi buyurtma</Badge>

      <Alert title="Tabriklaymiz!" variant="success">
        To'lovingiz muvaffaqiyatli qabul qilindi.
      </Alert>

      <Alert title="Xatolik yuz berdi!" variant="error">
        Parol noto'g'ri! Iltimos, <strong>qaytadan urinib ko'ring</strong>.
      </Alert>

      <UserCard
        fullName="Jasmina Karimova"
        role="Frontend Dasturchi"
        avatarUrl="https://i.pravatar.cc/100?img=5"
        isOnline={true}
      />

      <UserCard
        fullName="Sardor Aliyev"
        role="Backend Dasturchi"
        isOnline={false}
      />

      <div ClassName="row">
        <Card title="Tizimga kirish">
          <Input />
          <Input />
          <Button>Kirish</Button>
        </Card>

        <Card title="Kun mahsuloti">
          <p>AirPods Pro 2</p>
          <p>2 850 000 so'm</p>
          <Badge type="success">Chegirma</Badge>
          <Button>Xarid qilish</Button>
        </Card>
      </div>
    </>
  );
}

export default App;
