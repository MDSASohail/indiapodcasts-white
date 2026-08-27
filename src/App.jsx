// import { BrowserRouter } from "react-router-dom";
// import { Provider } from "react-redux";
// import { HelmetProvider } from "react-helmet-async";
// import { Toaster } from "react-hot-toast";
// import store from "@store/index";
// import AppRoutes from "./routes";
// import CookieConsent from "@components/ui/CookieConsent";

// function App() {
//   return (
//     <HelmetProvider>
//       <Provider store={store}>
//         <BrowserRouter>
//           <Toaster
//             position="top-right"
//             toastOptions={{
//               style: {
//                 background: "#1A1A1A",
//                 color: "#fff",
//                 border: "1px solid #2A2A2A",
//               },
//               success: {
//                 iconTheme: {
//                   primary: "#F5C518",
//                   secondary: "#0D0D0D",
//                 },
//               },
//             }}
//           />
//           <AppRoutes />
//           <CookieConsent />
//         </BrowserRouter>
//       </Provider>
//     </HelmetProvider>
//   );
// }

// export default App;


import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { Provider, useDispatch } from "react-redux";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "react-hot-toast";
import store from "@store/index";
import AppRoutes from "./routes";
import CookieConsent from "@components/ui/CookieConsent";
import { fetchSettings } from "@store/slices/settingsSlice";
import { fetchCategories } from "@store/slices/categoriesSlice";
import { fetchMe } from "@store/slices/authSlice";
import ErrorBoundary from "@components/ui/ErrorBoundary";
import { AdminAuthProvider } from '@pages/admin/auth/AdminAuthContext'

// Bootstrap component - fetches global data once on load
// Bootstrap - fires API calls but never blocks render
// All slices have fallback data so UI always shows
const AppBootstrap = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // Fire and forget - slices use fallback if these fail
    dispatch(fetchSettings());
    dispatch(fetchCategories());

    // Restore auth session if token exists
    const token = localStorage.getItem("ip_token");
    if (token) dispatch(fetchMe());
  }, [dispatch]);

  return null;
};

function App() {
  return (
    <HelmetProvider>
      <Provider store={store}>
        <BrowserRouter>
          <AdminAuthProvider>
            <ErrorBoundary>
              <AppBootstrap />
              <Toaster
                position="top-right"
                toastOptions={{
                  style: {
                    background: "#1A1A1A",
                    color: "#fff",
                    border: "1px solid #2A2A2A",
                  },
                  success: {
                    iconTheme: {
                      primary: "#F5C518",
                      secondary: "#0D0D0D",
                    },
                  },
                }}
              />
              <AppRoutes />
              <CookieConsent />
            </ErrorBoundary>
          </AdminAuthProvider>
        </BrowserRouter>
      </Provider>
    </HelmetProvider>
  );
}

export default App;