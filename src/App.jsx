import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer";
import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer";
import { CartView } from "./components/Cart/CartView";
import { ProductFormContainer } from "./components/adminComponents/ProductForm/ProductFormContainer";
import { ProductSuccess } from "./components/adminComponents/ProductSuccess";
import { PublicLayout } from "./layouts/PublicLayout";
import { AdminLayout } from "./layouts/AdminLayout";
import { Login } from "./components/Login/Login";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute";
import { Dashboard } from "./components/adminComponents/Dashboard/Dashboard";
import { AdminProductsList } from "./components/adminComponents/AdminProductsList/AdminProductsList";
import { ProductEditContainer } from "./components/adminComponents/ProductEditContainer/ProductEditContainer";
import { SobreNosotros } from "./components/SobreNosotros/SobreNosotros";

function App() {
  return (
    <Routes>
      {/* ---------------------- RUTAS PÚBLICAS ------------------------- */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/category/:category" element={<ItemListContainer />} />
        <Route path="/product/:id" element={<ItemDetailContainer />} />
        <Route path="/carrito" element={<CartView />} />
        <Route path="/sobre-nosotros" element={<SobreNosotros />} />
      </Route>

      {/* Login por fuera de AdminLayout para acceder sin estar logueado */}
      <Route path="/admin/login" element={<Login />} />

      {/* ----------------------------- ADMIN --------------------------- */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="products" element={<AdminProductsList />} />
        <Route path="products/new" element={<ProductFormContainer />} />
        <Route path="products/edit/:id" element={<ProductEditContainer />} />
        <Route path="products/success/:id" element={<ProductSuccess />} />
      </Route>
    </Routes>
  );
}

export default App;