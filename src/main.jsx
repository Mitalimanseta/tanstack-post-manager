import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import{QueryClient , QueryClientProvider} from "@tanstack/react-query"

// creating query client here
const queryClient = new QueryClient();
createRoot(document.getElementById('root')).render(
  <StrictMode>
     {/* Providing query client  to entire application */}
    <QueryClientProvider client={queryClient}>
        <App />
    </QueryClientProvider>
  </StrictMode>,
)
