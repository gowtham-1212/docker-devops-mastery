import React from 'react';

export default function Dashboard({ orders, inventory, nodeInfo }) {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', background: '#f8fafc', minHeight: '100vh' }}>
      <header style={{ marginBottom: '2rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '1rem' }}>
        <h1 style={{ color: '#1e40af', margin: 0 }}>Enterprise Swarm Dashboard</h1>
        <p style={{ color: '#64748b' }}>Real-time Microservices Status</p>
      </header>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <section style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
          <h2 style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '0.5rem' }}>📦 Order Service</h2>
          <div style={{ background: orders.error ? '#fef2f2' : '#f0fdf4', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
             Status: <b>{orders.error ? '🔴 Offline' : '🟢 Healthy'}</b>
          </div>
          <pre style={{ fontSize: '0.8rem', background: '#f8fafc', padding: '1rem', borderRadius: '4px' }}>
            {JSON.stringify(orders, null, 2)}
          </pre>
        </section>

        <section style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
          <h2 style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '0.5rem' }}>📊 Inventory Service</h2>
           <div style={{ background: inventory.error ? '#fef2f2' : '#f0fdf4', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
             Status: <b>{inventory.error ? '🔴 Offline' : '🟢 Healthy'}</b>
          </div>
          <pre style={{ fontSize: '0.8rem', background: '#f8fafc', padding: '1rem', borderRadius: '4px' }}>
            {JSON.stringify(inventory, null, 2)}
          </pre>
        </section>
      </div>
      
      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#eff6ff', borderRadius: '12px', border: '1px solid #dbeafe' }}>
        <h3 style={{ margin: '0 0 0.5rem 0', color: '#1e40af' }}>📡 Infrastructure Info</h3>
        <p style={{ margin: 0, fontSize: '0.9rem' }}>
          <b>Internal DNS Resolution:</b> Frontend → Order Service (Port 3001) | Inventory Service (Port 3002)
        </p>
        <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>
          <b>Container ID:</b> {nodeInfo.hostname || 'Unknown'}
        </p>
      </div>

      <footer style={{ marginTop: '2rem', color: '#94a3b8', fontSize: '0.8rem', textAlign: 'center' }}>
        Lab 07 - Docker Swarm Autoscaling & High Availability POC
      </footer>
    </div>
  );
}

export async function getServerSideProps() {
  const os = require('os');
  const nodeInfo = { hostname: os.hostname() };

  // Use the service names defined in docker-compose.yml / docker-compose.prod.yml
  // When deploying via 'docker stack deploy', these are the correct internal hostnames
  // When running in Docker Swarm, we use the service names.
  // When running locally on your Mac/PC, we MUST use localhost.
  const ORDER_SERVICE_URL = process.env.ORDER_SERVICE_URL || 'http://localhost:3001/api/orders';
  const INVENTORY_SERVICE_URL = process.env.INVENTORY_SERVICE_URL || 'http://localhost:3002/api/inventory';

  let orders = { error: 'Service Unavailable' };
  let inventory = { error: 'Service Unavailable' };

  try {
    const orderRes = await fetch(ORDER_SERVICE_URL);
    if (orderRes.ok) orders = await orderRes.json();
  } catch (e) {
    console.error('Failed to fetch orders:', e.message);
  }

  try {
    const invRes = await fetch(INVENTORY_SERVICE_URL);
    if (invRes.ok) inventory = await invRes.json();
  } catch (e) {
    console.error('Failed to fetch inventory:', e.message);
  }
  
  return {
    props: {
      orders,
      inventory,
      nodeInfo
    }
  };
}
