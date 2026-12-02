import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from "react-router-dom";
import routes from './Routes/routes';
import Provider from './provider/Provider';
import { HelmetProvider } from 'react-helmet-async';
import { ToastContainer } from 'react-toastify';
import { QueryClient, QueryClientProvider, } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react';

const queryClient = new QueryClient()


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Provider>
        <HelmetProvider>
          {/* Animations switch off for people who ask their OS to reduce motion */}
          <MotionConfig reducedMotion="user">
            <RouterProvider router={routes} />
          </MotionConfig>
          {/* Bottom-right so messages don't cover page headers */}
          <ToastContainer position="bottom-right" />
        </HelmetProvider>
      </Provider>
     
    </QueryClientProvider>
  </StrictMode>,
)
