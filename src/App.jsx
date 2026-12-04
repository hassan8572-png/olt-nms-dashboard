import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';

const olt = {
  name: 'epon-olt',
  serial: 'V1911300417',
  hardware: 'V1.1.4L',
  firmware: 'V1.01.56',
  mac: '80:14:A8:FF:F8:07',
  softwareTime: '23/09/2024',
  model: 'EPON-OLT',
};

const ports = [
  { id: 1, name: 'PON 1', onu: 64, online: 61, traffic: '2.84 Gb/s' },
  { id: 2, name: 'PON 2', onu: 64, online: 58, traffic: '2.41 Gb/s' },
  { id: 3, name: 'PON 3', onu: 64, online: 63, traffic: '3.12 Gb/s' },
  { id: 4, name: 'PON 4', onu: 64, online: 55, traffic: '1.96 Gb/s' },
  { id: 5, name: 'PON 5', onu: 64, online: 60, traffic: '2.67 Gb/s' },
  { id: 6, name: 'PON 6', onu: 64, online: 57, traffic: '2.18 Gb/s' },
  { id: 7, name: 'PON 7', onu: 64, online: 62, traffic: '2.93 Gb/s' },
  { id: 8, name: 'PON 8', onu: 64, online: 56, traffic: '2.03 Gb/s' },
];

const onus = [
  ['ONU-001', 'PON 1 / 1', 'Online', '-18.4 dBm', '4.8 ms'],
  ['ONU-002', 'PON 1 / 2', 'Online', '-21.2 dBm', '5.1 ms'],
  ['ONU-014', 'PON 2 / 14', 'Offline', '—', '—'],
  ['ONU-031', 'PON 3 / 31', 'Online', '-19.7 dBm', '4.5 ms'],
  ['ONU-044', 'PON 4 / 44', 'Online', '-23.1 dBm', '6.2 ms'],
  ['ONU-052', 'PON 5 / 52', 'Warning', '-27.8 dBm', '8.9 ms'],
];

function Icon({ name }) {
  const paths = {
    grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
    device: 'M4 5h16v11H4zm4 15h8M8 16v4m8-4v4',
    network: 'M12 3v18M5 7h14M5 7l-3 4m3-4 3 4m14-4-3 4m3-4-3 4',
    alert: 'M12 3 2.5 20h19L12 3zm0 6v5m0 3v.01',
    settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0-5v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1',
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function App() {
  const [menu, setMenu] = useState('Overview');
  const [tab, setTab] = useState('PON Ports');
  const online = useMemo(() => ports.reduce((sum, p) => sum + p.online, 0), []);

  return (
    <div className="shell">
      <aside>
        <div className="brand"><span className="brand-mark">N</span><span>NMS</span></div>
        <nav>
          {[['Overview','grid'], ['Devices','device'], ['Network','network'], ['Alarms','alert'], ['Settings','settings']].map(([label, icon]) =>
            <button key={label} className={menu === label ? 'active' : ''} onClick={() => setMenu(label)}><Icon name={icon}/><span>{label}</span></button>
          )}
        </nav>
        <div className="side-device">
          <div className="signal"><span></span><span></span><span></span></div>
          <div><strong>OLT Connected</strong><small>SNMP monitoring</small></div>
        </div>
      </aside>

      <main>
        <header>
          <div><p className="eyebrow">NETWORK OPERATIONS</p><h1>{olt.name}</h1></div>
          <div className="header-actions"><button className="icon-button">•••</button><button className="refresh">Refresh</button></div>
        </header>

        <section className="stats">
          <article><div className="stat-icon blue">▦</div><div><small>ONU Status</small><strong>{online}</strong><span className="positive">{((online / 512) * 100).toFixed(1)}% online</span></div></article>
          <article><div className="stat-icon cyan">↗</div><div><small>Upstream</small><strong>4.82 Gb/s</strong><span>Peak 6.41 Gb/s</span></div></article>
          <article><div className="stat-icon purple">↙</div><div><small>Downstream</small><strong>19.40 Gb/s</strong><span>Peak 21.82 Gb/s</span></div></article>
          <article><div className="stat-icon amber">!</div><div><small>Active Alarms</small><strong>3</strong><span className="negative">1 critical</span></div></article>
        </section>

        <section className="content-grid">
          <article className="panel overview">
            <div className="panel-title"><div><p>Device overview</p><h2>{olt.model}</h2></div><span className="status-pill">Online</span></div>
            <div className="device-grid">
              {[
                ['Serial Number', olt.serial], ['Hardware Version', olt.hardware], ['Firmware Version', olt.firmware],
                ['MAC Address', olt.mac], ['Software Created', olt.softwareTime], ['Management', '10.0.0.1'],
              ].map(([label, value]) => <div key={label}><small>{label}</small><strong>{value}</strong></div>)}
            </div>
          </article>

          <article className="panel utilization">
            <div className="panel-title"><div><p>System performance</p><h2>Today</h2></div></div>
            <div className="gauge-wrap"><div className="gauge"><div><strong>42%</strong><small>CPU</small></div></div><div className="gauge memory"><div><strong>68%</strong><small>Memory</small></div></div></div>
          </article>
        </section>

        <section className="panel table-panel">
          <div className="tabs">{['PON Ports','ONU Devices','Recent Alarms'].map(t => <button key={t} onClick={() => setTab(t)} className={tab === t ? 'selected' : ''}>{t}</button>)}</div>
          {tab === 'PON Ports' && <table><thead><tr><th>Port</th><th>Registered ONU</th><th>Online</th><th>Traffic</th><th>Status</th></tr></thead><tbody>{ports.map(p => <tr key={p.id}><td><span className="port-dot"></span>{p.name}</td><td>{p.onu}</td><td>{p.online}</td><td>{p.traffic}</td><td><span className="status-pill">Normal</span></td></tr>)}</tbody></table>}
          {tab === 'ONU Devices' && <table><thead><tr><th>ONU</th><th>Location</th><th>Status</th><th>Optical RX</th><th>Latency</th></tr></thead><tbody>{onus.map(r => <tr key={r[0]}>{r.map((v, i) => <td key={i}>{i === 2 ? <span className={`onu-${v.toLowerCase()}`}>{v}</span> : v}</td>)}</tr>)}</tbody></table>}
          {tab === 'Recent Alarms' && <table><thead><tr><th>Severity</th><th>Source</th><th>Event</th><th>Time</th></tr></thead><tbody><tr><td><span className="onu-offline">Critical</span></td><td>PON 2 / ONU-014</td><td>LOS — link signal lost</td><td>12 min ago</td></tr><tr><td><span className="onu-warning">Warning</span></td><td>PON 5 / ONU-052</td><td>Low optical receive power</td><td>26 min ago</td></tr></tbody></table>}
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
