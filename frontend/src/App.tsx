import { Navigate, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import SettingsPage from "./pages/SettingsPage";
import { checkApiHealth } from "./services/mediaService";

console.log(await checkApiHealth());

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
