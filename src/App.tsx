import { useState } from 'react';
import {
  Activity, BatteryCharging, CheckCircle2, Circle, Cloud, Monitor,
  ShieldCheck, Smartphone, Wifi, WifiOff, Zap,
} from 'lucide-react';

function App() {
  const [server, setServer] = useState('');
  const [pairCode, setPairCode] = useState('');
  const [saved, setSaved] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const saveSetup = () => setSaved(Boolean(server.trim() && pairCode.trim()));

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Cloud size={21} /></div>
          <span>AFK<span className="brand-light"> / PHONE</span></span>
        </div>
        <div className="side-label">WORKSPACE</div>
        <div className="nav-item active"><Monitor size={17} /> Overview</div>
        <div className="nav-item"><Smartphone size={17} /> My device <span className="nav-dot" /></div>
        <div className="nav-item"><Activity size={17} /> Session activity</div>
        <div className="side-bottom">
          <div className="secure-icon"><ShieldCheck size={17} /></div>
          <div><strong>Private connection</strong><small>Your device, your access.</small></div>
        </div>
      </aside>

      <section className="main">
        <header className="topbar">
          <div className="crumb">WORKSPACE <span>/</span> OVERVIEW</div>
          <div className="top-right">
            <span className="status-pill"><i /> Setup mode</span>
            <div className="avatar">AF</div>
          </div>
        </header>

        <div className="content">
          <div className="welcome">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> PERSONAL DEVICE CLOUD</div>
              <h1>Your phone.<br /><em>On your terms.</em></h1>
              <p className="intro">A remote window into your Android device, built for long-running sessions and hands-off monitoring.</p>
            </div>
            <div className="hero-art">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="phone-illustration">
                <div className="phone-speaker" />
                <div className="phone-screen">
                  <div className="screen-top">ANDROID DEVICE <span>•••</span></div>
                  <div className="screen-clock">--:--</div>
                  <div className="screen-date">Waiting for connection</div>
                  <div className="screen-widgets"><span /><span /><span /></div>
                  <div className="screen-bar" />
                </div>
              </div>
              <div className="floating-chip"><WifiOff size={14} /> NOT PAIRED</div>
            </div>
          </div>

          <div className="section-head">
            <div><div className="eyebrow">DEVICE STATUS</div><h2>Connection overview</h2></div>
            <span className="muted-small">LIVE STATUS · PENDING SETUP</span>
          </div>

          <div className="stats">
            <div className="stat-card"><div className="stat-icon"><Smartphone size={18} /></div><div className="stat-name">DEVICE</div><div className="stat-value">Not paired</div><div className="stat-foot"><Circle size={8} /> Waiting for Android</div></div>
            <div className="stat-card"><div className="stat-icon"><Wifi size={18} /></div><div className="stat-name">NETWORK</div><div className="stat-value">Not connected</div><div className="stat-foot">Phone Wi-Fi will be checked by companion</div></div>
            <div className="stat-card"><div className="stat-icon"><BatteryCharging size={18} /></div><div className="stat-name">BATTERY</div><div className="stat-value">—</div><div className="stat-foot">Available after pairing</div></div>
            <div className="stat-card"><div className="stat-icon"><Zap size={18} /></div><div className="stat-name">AFK SESSION</div><div className="stat-value">Inactive</div><div className="stat-foot">No session running</div></div>
          </div>

          <div className="setup-grid">
            <div className="panel setup-panel">
              <div className="panel-heading">
                <div><div className="eyebrow">FIRST-TIME SETUP</div><h2>Connect your Android</h2></div>
                <span className="step-tag">STEP 01 / 02</span>
              </div>
              <p className="panel-copy">Add the connection details from your Android companion service. This dashboard does not connect to the phone until that service is installed and running.</p>
              <label htmlFor="server">COMPANION SERVER ADDRESS</label>
              <input id="server" value={server} onChange={e => { setServer(e.target.value); setSaved(false); }} placeholder="https://your-device-host.example" autoCapitalize="none" />
              <label htmlFor="pair-code">PAIRING CODE</label>
              <input id="pair-code" value={pairCode} onChange={e => { setPairCode(e.target.value); setSaved(false); }} placeholder="Enter the one-time code" autoCapitalize="off" />
              <button className="primary-btn" onClick={saveSetup} disabled={!server.trim() || !pairCode.trim()}>
                {saved ? <><CheckCircle2 size={16} /> Details saved locally</> : <>Save connection details <span>↗</span></>}
              </button>
              {saved && <div className="inline-note">Saved in this page only. No connection has been made yet.</div>}
              <button className="text-btn" onClick={() => setShowHelp(!showHelp)}>{showHelp ? 'Hide setup notes' : 'Where do I get these details?'} <span>↗</span></button>
              {showHelp && <div className="help-box">You need a companion service running on your Android phone or a trusted host. It must provide secure pairing and a supported remote-screen/control endpoint. The server address and one-time pairing code come from that service. Do not enter your Google password or other account passwords here.</div>}
            </div>

            <div className="panel steps-panel">
              <div className="eyebrow">HOW IT COMES ONLINE</div>
              <h2>Three things to get ready</h2>
              <div className="step-list">
                <div className="step"><div className="step-number">01</div><div><strong>Prepare your Android</strong><p>Install and configure a compatible companion service on your own phone.</p></div><span className="pending">PENDING</span></div>
                <div className="step"><div className="step-number">02</div><div><strong>Pair securely</strong><p>Use the service's server address and temporary pairing code.</p></div><span className="pending">PENDING</span></div>
                <div className="step"><div className="step-number">03</div><div><strong>Start a remote session</strong><p>Screen viewing and controls appear after a real connection is established.</p></div><span className="pending">PENDING</span></div>
              </div>
              <div className="note"><ShieldCheck size={17} /><span><strong>Screen-off note</strong><br />Keeping a phone reachable with its display off depends on Android version, power settings and the companion service. The phone must stay powered and online.</span></div>
            </div>
          </div>

          <footer><span>AFK / PHONE <b>·</b> PERSONAL DEVICE DASHBOARD</span><span>SECURE BY DESIGN <ShieldCheck size={13} /></span></footer>
        </div>
      </section>
    </main>
  );
}

export default App;
