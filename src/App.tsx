import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { XiangqiGame } from './pages/XiangqiGame';
import { MahjongGame } from './pages/MahjongGame';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="game/xiangqi" element={<XiangqiGame />} />
          <Route path="game/mahjong" element={<MahjongGame />} />
          {/* Add more routes here */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;