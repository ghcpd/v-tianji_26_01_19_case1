import React from 'react';
import ReactDOM from 'react-dom/client';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { Input } from './components/Input';
import { Modal } from './components/Modal';
import { Dropdown } from './components/Dropdown';

function App() {
  const [modalOpen, setModalOpen] = React.useState(false);
  const dropdownOptions = [
    { label: 'Option 1', value: '1' },
    { label: 'Option 2', value: '2' },
    { label: 'Option 3', value: '3' }
  ];

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>UI Component Library Demo</h1>
      
      <Card title="Buttons">
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Card>

      <Card title="Input" style={{ marginTop: '1rem' }}>
        <Input placeholder="Enter text here" />
      </Card>

      <Card title="Dropdown" style={{ marginTop: '1rem' }}>
        <Dropdown options={dropdownOptions} placeholder="Select an option" />
      </Card>

      <Card title="Modal" style={{ marginTop: '1rem' }}>
        <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Example Modal"
        >
          <p>This is a modal dialog.</p>
        </Modal>
      </Card>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
