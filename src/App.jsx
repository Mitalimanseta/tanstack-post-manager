import { Toaster } from 'react-hot-toast';
import { TopNabBar } from './componants/TopNavBar';
import { DashBord } from './componants/DashBord';

function App() {
  return (
      <div className="bg-gray-50 text-gray-800 font-sans min-h-screen">
        <Toaster position="top-right" reverseOrder={false} />
        <TopNabBar />
        <DashBord />
      </div>
  );
}

export default App;
