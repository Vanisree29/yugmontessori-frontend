import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import { ConfigRoutes } from "./components/routing/RoutesConfig";
import { publicRoutes, routeConfig } from "./constants/routeConfig";
import { Toaster } from "react-hot-toast";
import { getUser } from "./services/auth.service";

function App() {
  const user = getUser();
  const userRole = user?.role?.toLowerCase() || null;

  // Add this check - if no valid user, don't pass userRole at all
  const isAuthenticated = user && user.role;

  return (
    <BrowserRouter>
      <Toaster />
      <Routes>
        {/* Public routes - no Layout */}
        <Route
          path="/auth/*"
          element={<ConfigRoutes config={publicRoutes} />}
        />

        {/* Protected routes - with Layout */}
        <Route
          path="/*"
          element={
            <Layout>
              <ConfigRoutes
                config={routeConfig}
                userRole={isAuthenticated ? userRole.toLowerCase() : null}
              />
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
