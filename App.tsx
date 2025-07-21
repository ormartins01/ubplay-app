import { StatusBar } from 'expo-status-bar';
import './global.css';
import { UbPlayApp } from '~/UbPlayApp';

export default function App() {
  return (
    <>
      <UbPlayApp />
      <StatusBar style="auto" />
    </>
  );
}
