
import React, { useMemo, useState, useEffect } from "react";
import {
  LayoutDashboard, MapPinned, Bell, CloudRain, BrainCircuit, Database,
  FileText, Settings, Mountain, Menu, Search, RefreshCw, ChevronRight,
  AlertTriangle, CheckCircle2, Clock3, Activity, Droplets, Waves, Layers3,
  ExternalLink, Filter, X, ShieldCheck, ArrowUpRight, Eye, Map, Info
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from "recharts";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import { states, sites, initialAlerts, rainfall } from "./data";

const nav = [
  ["Dashboard", LayoutDashboard], ["Monitoring Sites", MapPinned], ["Coverage Map", Map],
  ["Alerts", Bell], ["Rainfall Analysis", CloudRain], ["Model Insights", BrainCircuit],
  ["Data Sources", Database], ["Reports", FileText], ["Settings", Settings]
];

const riskClass = r => r.toLowerCase();

const IconStat = ({icon:Icon, label, value, sub, color}) => (
  <div className={`stat-card ${color}`}>
    <div className="stat-top"><span>{label}</span><Icon size={18}/></div>
    <strong>{value}</strong><small>{sub}</small>
  </div>
);

function RiskBadge({risk}) {
  return <span className={`risk-badge ${riskClass(risk)}`}>{risk}</span>;
}

function SectionTitle({eyebrow, title, desc, action}) {
  return (
    <div className="section-title">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
        {desc && <p>{desc}</p>}
      </div>
      {action}
    </div>
  );
}

function MapView({filteredSites, onSelect, compact=false}) {
  return (
    <div className={`map-wrap ${compact ? "compact-map" : ""}`}>
      <MapContainer
        center={[25.7, 92.5]}
        zoom={6}
        scrollWheelZoom={false}
        className="leaflet-map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {filteredSites.map(site => (
          <CircleMarker
            key={site.id}
            center={[site.lat,site.lng]}
            radius={site.risk==="High"?10:site.risk==="Moderate"?8:6}
            pathOptions={{
              color:"#fff",
              weight:2,
              fillColor:site.risk==="High"?"#e34f58":site.risk==="Moderate"?"#e9a52f":"#16a879",
              fillOpacity:.95
            }}
          >
            <Popup>
              <b>{site.name}</b><br/>
              {site.state}<br/>
              Risk: {site.risk}<br/>
              <button className="popup-link" onClick={()=>onSelect(site)}>
                View monitoring details
              </button>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>

      <div className="map-legend">
        <span><i className="dot high"/> High</span>
        <span><i className="dot moderate"/> Moderate</span>
        <span><i className="dot low"/> Low</span>
      </div>
    </div>
  );
}

function App() {
  const [page,setPage] = useState("Dashboard");
  const [state,setState] = useState("All NER");
  const [selected,setSelected] = useState(sites[0]);
  const [alerts,setAlerts] = useState(initialAlerts);
  const [alertTab,setAlertTab] = useState("Active");
  const [query,setQuery] = useState("");
  const [mobileOpen,setMobileOpen] = useState(false);
  const [toast,setToast] = useState("");

  const filteredSites = useMemo(
    ()=>sites.filter(s=>
      (state==="All NER"||s.state===state)&&
      (`${s.name} ${s.state} ${s.id}`.toLowerCase().includes(query.toLowerCase()))
    ),
    [state,query]
  );

  const visibleAlerts = alerts.filter(a=>alertTab==="All"||a.status===alertTab);

  const counts = {
    High:filteredSites.filter(s=>s.risk==="High").length,
    Moderate:filteredSites.filter(s=>s.risk==="Moderate").length,
    Low:filteredSites.filter(s=>s.risk==="Low").length
  };

  const notify = msg => {
    setToast(msg);
    setTimeout(()=>setToast(""),2600);
  };

  const updateAlert = (id,status) => {
    setAlerts(old=>old.map(a=>a.id===id?{...a,status}:a));
    notify(`Alert ${id} marked ${status.toLowerCase()}.`);
  };

  const go = p => {
    setPage(p);
    setMobileOpen(false);
  };

  const selectSite = s => {
    setSelected(s);
    setPage("Monitoring Sites");
  };

  const pageIntro = {
    "Monitoring Sites":["FIELD MONITORING","Monitoring locations","Explore monitoring points and inspect site-level risk indicators."],
    "Coverage Map":["GEOSPATIAL VIEW","NER coverage map","Explore the distribution of sample monitoring locations across Northeast India."],
    "Alerts":["RESPONSE CENTRE","Alert management","Review, acknowledge and resolve monitoring alerts."],
    "Rainfall Analysis":["WEATHER INTELLIGENCE","Rainfall analysis","Review sample rainfall trends across monitored locations."],
    "Model Insights":["AI / ML EXPLAINABILITY","Model insights","Understand the factors that contribute to the experimental risk index."],
    "Data Sources":["DATA TRANSPARENCY","Data sources","Review the provenance and freshness of information shown in this prototype."],
    "Reports":["REPORTING","Monitoring reports","A compact overview of sample monitoring activity."],
    "Settings":["PREFERENCES","Settings","Prototype preferences and project information."]
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen?"open":""}`}>
        <div className="brand">
          <div className="brand-mark"><Mountain size={23}/></div>
          <div>
            <b>Landslide Watch</b>
            <span>NER · EARLY WARNING</span>
          </div>
          <button className="close-menu" onClick={()=>setMobileOpen(false)}>
            <X size={18}/>
          </button>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav>
          {nav.map(([label,Icon])=>(
            <button
              key={label}
              className={`nav-item ${page===label?"active":""}`}
              onClick={()=>go(label)}
            >
              <Icon size={18}/>
              <span>{label}</span>
              {label==="Alerts"&&<em>{alerts.filter(a=>a.status==="Active").length}</em>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-status">
            <span className="pulse-dot"/> Prototype running
            <small>Sample environment</small>
          </div>
          <div className="profile">
            <div className="avatar">LW</div>
            <div>
              <b>Project Workspace</b>
              <small>Research prototype</small>
            </div>
            <Settings size={16}/>
          </div>
        </div>
      </aside>

      {mobileOpen&&<div className="scrim" onClick={()=>setMobileOpen(false)}/>}

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={()=>setMobileOpen(true)}>
            <Menu/>
          </button>
          <div className="breadcrumb">
            Workspace <ChevronRight size={14}/> <b>{page}</b>
          </div>
          <div className="top-actions">
           <button
              className="icon-button"
              title="Refresh dashboard"
              onClick={() => window.location.reload()}
           >
             <RefreshCw size={17}/>
            </button>
        </div>
        </header>

        <div className="content content-shell">
          {page==="Dashboard" ?
            <Dashboard
              state={state}
              setState={setState}
              filteredSites={filteredSites}
              counts={counts}
              alerts={alerts}
              onSelect={selectSite}
              go={go}
            /> :
            page==="Monitoring Sites" ?
            <Monitoring
              selected={selected}
              setSelected={setSelected}
              filteredSites={filteredSites}
              onSelect={setSelected}
            /> :
            page==="Coverage Map" ?
            <Coverage
              state={state}
              setState={setState}
              filteredSites={filteredSites}
              onSelect={selectSite}
            /> :
            page==="Alerts" ?
            <Alerts
              alerts={visibleAlerts}
              allAlerts={alerts}
              alertTab={alertTab}
              setAlertTab={setAlertTab}
              updateAlert={updateAlert}
            /> :
            page==="Rainfall Analysis" ?
            <Rainfall state={state} setState={setState}/> :
            page==="Model Insights" ?
            <Insights/> :
            page==="Data Sources" ?
            <Sources/> :
            page==="Reports" ?
            <Reports sites={sites} alerts={alerts}/> :
            <SettingsPage/>
          }

        

          <footer>
            © 2026 Landslide Watch NER
          </footer>
        </div>
      </main>

      {toast&&<div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
    </div>
  );
}


function Dashboard({state,setState,filteredSites,counts,alerts,onSelect,go}) {
  const recent = alerts.slice(0,3);

  const [liveRainfall, setLiveRainfall] = useState([]);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");
  const [weatherUpdated, setWeatherUpdated] = useState("");
  const [weatherLocations, setWeatherLocations] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function getDashboardWeather() {
      setWeatherLoading(true);
      setWeatherError("");
      setLiveRainfall([]);
      setWeatherLocations(0);

      try {
        const results = await Promise.allSettled(
          filteredSites.map(async site => {
            const response = await fetch(
              `https://landslide-watch-ner-backend.onrender.com?latitude=${site.lat}&longitude=${site.lng}`
            );

            if (!response.ok) {
              throw new Error("Weather request failed");
            }

            return await response.json();
          })
        );

        const successful = results
          .filter(result => result.status === "fulfilled")
          .map(result => result.value);

        if (successful.length === 0) {
          throw new Error("No weather data available.");
        }

        const referenceTime = successful[0].current.time;
        const referenceTimestamp = new Date(referenceTime).getTime();
        const hourlyValues = {};

        successful.forEach(weather => {
          weather.hourly.time.forEach((time, index) => {
            const timestamp = new Date(time).getTime();
            const difference = referenceTimestamp - timestamp;

            if (
              difference >= 0 &&
              difference <= 24 * 60 * 60 * 1000
            ) {
              if (!hourlyValues[time]) {
                hourlyValues[time] = {
                  total: 0,
                  count: 0
                };
              }

              hourlyValues[time].total +=
                weather.hourly.precipitation[index];

              hourlyValues[time].count += 1;
            }
          });
        });

        const chartData = Object.entries(hourlyValues)
          .map(([time, values]) => ({
            time: new Date(time).toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
              timeZone: "Asia/Kolkata"
            }),
            rain: Number(
              (values.total / values.count).toFixed(2)
            ),
            timestamp: time
          }))
          .sort(
            (a,b) =>
              new Date(a.timestamp) - new Date(b.timestamp)
          );

        if (!cancelled) {
          setLiveRainfall(chartData);
          setWeatherLocations(successful.length);
          setWeatherUpdated(referenceTime);
        }
      } catch (error) {
        if (!cancelled) {
          setWeatherError(error.message);
        }
      } finally {
        if (!cancelled) {
          setWeatherLoading(false);
        }
      }
    }

    getDashboardWeather();

    return () => {
      cancelled = true;
    };
  }, [filteredSites]);

  return (
    <>
      <div className="welcome-row dashboard-hero">
        <div>
          <div className="eyebrow">NER MONITORING NETWORK</div>
          <h1>Operations Dashboard</h1>
          <p>Geospatial intelligence · Weather monitoring · Terrain analysis</p>
        </div>
        <div className="mode-chip">
          <Activity size={16}/> Research mode
        </div>
      </div>

      <div className="state-tabs">
        {states.map(s => (
          <button
            key={s}
            className={state === s ? "selected" : ""}
            onClick={() => setState(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="stats-grid">
        <IconStat
          icon={AlertTriangle}
          label="High risk"
          value={counts.High}
          sub="Sample site categories"
          color="red"
        />
        <IconStat
          icon={Activity}
          label="Moderate risk"
          value={counts.Moderate}
          sub="Sample site categories"
          color="amber"
        />
        <IconStat
          icon={CheckCircle2}
          label="Low risk"
          value={counts.Low}
          sub="Sample site categories"
          color="green"
        />
        <IconStat
          icon={MapPinned}
          label="Total locations"
          value={filteredSites.length}
          sub="Configured monitoring points"
          color="blue"
        />
      </div>

      <div className="dashboard-grid">
        <section className="panel map-panel map-feature">
          <div className="panel-heading">
            <div>
              <h3>Northeast India · Monitoring overview</h3>
              <p>Configured monitoring locations · Sample site categories</p>
            </div>
            <button
              className="text-action"
              onClick={() => go("Coverage Map")}
            >
              Full map <ArrowUpRight size={15}/>
            </button>
          </div>

          <MapView
            filteredSites={filteredSites}
            onSelect={onSelect}
          />
        </section>

        <section className="panel alerts-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent alerts</h3>
              <p>Sample alert records · Not live warnings</p>
            </div>
            <button
              className="text-action"
              onClick={() => go("Alerts")}
            >
              View all <ChevronRight size={15}/>
            </button>
          </div>

          <div className="alert-list">
            {recent.map(a => (
              <div className="alert-row" key={a.id}>
                <div className={`alert-icon ${riskClass(a.severity)}`}>
                  <AlertTriangle size={16}/>
                </div>
                <div className="alert-copy">
                  <b>{a.site}</b>
                  <small>{a.state} · {a.time}</small>
                </div>
                <RiskBadge risk={a.severity}/>
              </div>
            ))}
          </div>
        </section>

        <section className="panel chart-panel rainfall-panel">
          <div className="panel-heading">
            <div>
              <h3>Regional rainfall trend</h3>
              <p>Average hourly precipitation across available locations · mm</p>
            </div>
            <span className="tiny-tag">LIVE WEATHER</span>
          </div>

          {weatherLoading && (
            <p>Loading live rainfall data...</p>
          )}

          {weatherError && (
            <p>
              <AlertTriangle size={15}/> {weatherError}
            </p>
          )}

          {!weatherLoading && !weatherError && liveRainfall.length > 0 && (
            <>
              <div className="chart">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={liveRainfall}>
                    <defs>
                      <linearGradient
                        id="dashboardRainFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#16a6a4"
                          stopOpacity={.28}
                        />
                        <stop
                          offset="95%"
                          stopColor="#16a6a4"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#e9eef2"
                    />
                    <XAxis
                      dataKey="time"
                      tick={{fontSize:10}}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{fontSize:10}}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip/>
                    <Area
                      type="monotone"
                      dataKey="rain"
                      name="Average rainfall"
                      stroke="#149d9c"
                      fill="url(#dashboardRainFill)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <small className="muted">
                {weatherLocations} locations reporting · Updated{" "}
                {new Date(weatherUpdated).toLocaleString("en-IN", {
                  dateStyle: "medium",
                  timeStyle: "short",
                  timeZone: "Asia/Kolkata"
                })}
              </small>
            </>
          )}

          <small className="muted">
            Source: Open-Meteo weather model. Not direct rain-gauge observations.
          </small>
        </section>

        <section className="panel network-panel network-feature">
          <div className="panel-heading">
            <div>
              <h3>Monitoring network</h3>
              <p>Configured site distribution</p>
            </div>
            <span className="tiny-tag">NETWORK</span>
          </div>

          <div className="network-number">
            <strong>{sites.length}</strong>
            <span>configured locations</span>
          </div>

          <div className="progress-list">
            {[
              ["Meghalaya",3,9],
              ["Assam",1,9],
              ["Arunachal Pradesh",1,9],
              ["Other states",4,9]
            ].map(([n,v,t]) => (
              <div className="progress-item" key={n}>
                <div><span>{n}</span><b>{v}</b></div>
                <i>
                  <span style={{width:`${v/t*100}%`}}/>
                </i>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}




function Monitoring({selected,setSelected,filteredSites,onSelect}) {
  const [prediction, setPrediction] = useState(null);
  const [predictionLoading, setPredictionLoading] = useState(false);
  const [predictionError, setPredictionError] = useState("");

  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");

  // Fetch current weather for the selected monitoring location.
  useEffect(() => {
    let cancelled = false;

    async function getWeather() {
      setWeather(null);
      setWeatherError("");
      setWeatherLoading(true);

      try {
        const response = await fetch(
          `https://landslide-weather-cache.sankarmdms15.workers.dev/weather?latitude=${encodeURIComponent(selected.lat)}&longitude=${encodeURIComponent(selected.lng)}`
        );
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Weather request failed");
        }

        if (!cancelled) {
          setWeather(result);
        }
      } catch (error) {
        if (!cancelled) {
          setWeatherError(error.message || "Unable to fetch weather data");
        }
      } finally {
        if (!cancelled) {
          setWeatherLoading(false);
        }
      }
    }

    getWeather();
    return () => {
      cancelled = true;
    };
  }, [selected.id, selected.lat, selected.lng]);

  // The current model uses terrain features only: elevation and slope.
  useEffect(() => {
    let cancelled = false;

    async function getPrediction() {
      setPrediction(null);
      setPredictionError("");
      setPredictionLoading(true);

      try {
        const response = await fetch("https://landslide-watch-ner-backend.onrender.com/predict", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            elevation: Number(selected.elevation),
            slope: Number(selected.slope)
          })
        });
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Prediction request failed");
        }

        if (!cancelled) {
          setPrediction(result);
        }
      } catch (error) {
        if (!cancelled) {
          setPredictionError(error.message || "Prediction unavailable");
        }
      } finally {
        if (!cancelled) {
          setPredictionLoading(false);
        }
      }
    }

    getPrediction();
    return () => {
      cancelled = true;
    };
  }, [selected.id, selected.elevation, selected.slope]);

  // Sum hourly precipitation over the 24 hours preceding the API current time.
  const rainfall24h = weather?.hourly?.time && weather?.hourly?.precipitation
    ? weather.hourly.precipitation.reduce((total, amount, index) => {
        const hourTime = new Date(weather.hourly.time[index]).getTime();
        const currentTime = new Date(weather.current.time).getTime();
        const age = currentTime - hourTime;
        return age >= 0 && age <= 24 * 60 * 60 * 1000
          ? total + Number(amount || 0)
          : total;
      }, 0)
    : null;

  const updatedTime = weather?.current?.time
    ? new Date(weather.current.time).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Kolkata"
      })
    : "";

  return (
    <>
      <SectionTitle
        eyebrow="FIELD MONITORING"
        title="Monitoring locations"
        desc="Live weather conditions and experimental terrain-based model estimates."
        action={<span className="demo-pill"><span/> LIVE WEATHER</span>}
      />

      <div className="monitor-layout">
        <section className="panel site-list">
          <div className="search-box">
            <Search size={16}/>
            <input
              placeholder="Search monitoring locations"
              onChange={e => {
                const searchText = e.target.value.toLowerCase();
                if (!searchText) return;
                const matchingSite = filteredSites.find(site =>
                  site.name.toLowerCase().includes(searchText)
                );
                if (matchingSite) onSelect(matchingSite);
              }}
            />
          </div>

          {filteredSites.map(site => (
            <button
              className={`site-option ${selected.id === site.id ? "chosen" : ""}`}
              key={site.id}
              onClick={() => setSelected(site)}
            >
              <span className={`site-pin ${riskClass(site.risk)}`}/>
              <span>
                <b>{site.name}</b>
                <small>{site.state} · {site.id}</small>
              </span>
              <RiskBadge risk={site.risk}/>
            </button>
          ))}
        </section>

        <section className="panel site-detail">
          <div className="detail-heading">
            <div>
              <div className="eyebrow">{selected.id} · {selected.district}</div>
              <h2>{selected.name}</h2>
              <p>{selected.state} · Weather grid location</p>
            </div>
            <RiskBadge risk={selected.risk}/>
          </div>

          <div className="detail-map">
            <MapView filteredSites={[selected]} onSelect={() => {}} compact/>
          </div>

          <div className="panel-heading">
            <div>
              <h3>Live weather conditions</h3>
              <p>Source: Open-Meteo weather model</p>
            </div>
            <span className="tiny-tag">LIVE API</span>
          </div>

          {weatherLoading && <p>Fetching current weather data...</p>}

          {weatherError && (
            <div className="notice">
              <AlertTriangle size={17}/>
              Weather unavailable: {weatherError}
            </div>
          )}

          {weather && (
            <>
              <div className="metric-grid">
                <Metric icon={CloudRain} label="24h rainfall" value={rainfall24h === null ? "Unavailable" : `${rainfall24h.toFixed(1)} mm`}/>
                <Metric icon={Activity} label="Temperature" value={`${weather.current.temperature_2m} °C`}/>
                <Metric icon={Droplets} label="Humidity" value={`${weather.current.relative_humidity_2m}%`}/>
                <Metric icon={Waves} label="Wind speed" value={`${weather.current.wind_speed_10m} km/h`}/>
              </div>

              <div className="source-line">
                <CheckCircle2 size={15}/>
                Weather updated: {updatedTime}
              </div>
              <small className="muted">
                Weather-model data, not a direct rain-gauge observation. API grid coordinates: {weather.location.latitude}, {weather.location.longitude}.
              </small>
            </>
          )}

          <div className="panel-heading">
            <div>
              <h3>Terrain information</h3>
              <p>Existing project dataset · Not live measurements</p>
            </div>
          </div>

          <div className="metric-grid">
            <Metric icon={Mountain} label="Slope" value={`${selected.slope}°`}/>
            <Metric icon={Waves} label="Elevation" value={`${selected.elevation} m`}/>
          </div>

          <div className="why-card">
            <h3><BrainCircuit size={17}/> Experimental ML prediction</h3>
            {predictionLoading && <p>Calculating model score...</p>}
            {predictionError && <p>Prediction unavailable: {predictionError}</p>}
            {prediction && (
              <>
                <h2>{prediction.presence_background_score.toFixed(4)}</h2>
                <p>Presence-background model score</p>
                <small>{prediction.model}</small>
                <p>{prediction.warning}</p>
              </>
            )}
          </div>

          <div className="why-card">
            <h3><Info size={17}/> Data interpretation</h3>
            <p>
              Weather values are fetched from Open-Meteo. Terrain inputs and site categories currently come from the project's predefined dataset.
            </p>
            <p>
              The displayed site category is a sample label, not a live landslide warning.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}

function Metric({icon:Icon,label,value}) {
  return (
    <div className="metric">
      <Icon size={18}/>
      <small>{label}</small>
      <b>{value}</b>
    </div>
  );
}

function Coverage({state,setState,filteredSites,onSelect}) {
  return (
    <>
      <SectionTitle
        eyebrow="GEOSPATIAL VIEW"
        title="NER coverage map"
        desc="Explore sample monitoring points across Northeast India."
      />
      <div className="filter-line">
        <label>Filter by state</label>
        <select value={state} onChange={e=>setState(e.target.value)}>
          {states.map(s=><option key={s}>{s}</option>)}
        </select>
        <span>{filteredSites.length} locations shown</span>
      </div>
      <section className="panel large-map">
        <MapView filteredSites={filteredSites} onSelect={onSelect}/>
      </section>
      <div className="site-cards">
        {filteredSites.map(s=>(
          <button className="panel mini-site" key={s.id} onClick={()=>onSelect(s)}>
            <div>
              <b>{s.name}</b>
              <small>{s.state} · {s.id}</small>
            </div>
            <RiskBadge risk={s.risk}/>
          </button>
        ))}
      </div>
    </>
  );
}

function Alerts({alerts,allAlerts,alertTab,setAlertTab,updateAlert}) {
  const tabs=["Active","Acknowledged","Resolved","All"];

  return (
    <>
      <SectionTitle
        eyebrow="RESPONSE CENTRE"
        title="Alert management"
        desc="Review and manage sample alerts. Actions update this browser session only."
      />

      <div className="alert-summary">
        {["Active","Acknowledged","Resolved"].map(s=>(
          <div className="summary-chip" key={s}>
            <span>{s}</span>
            <b>{allAlerts.filter(a=>a.status===s).length}</b>
          </div>
        ))}
      </div>

      <section className="panel table-panel">
        <div className="table-toolbar">
          <div className="tab-switch">
            {tabs.map(t=>(
              <button
                key={t}
                className={alertTab===t?"on":""}
                onClick={()=>setAlertTab(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <span><Filter size={15}/> {alerts.length} records</span>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Alert ID</th><th>Location</th><th>Severity</th>
                <th>Issued</th><th>Evidence</th><th>Status</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {alerts.map(a=>(
                <tr key={a.id}>
                  <td><b>{a.id}</b></td>
                  <td>{a.site}<small>{a.state}</small></td>
                  <td><RiskBadge risk={a.severity}/></td>
                  <td>{a.time}</td>
                  <td>{a.evidence}</td>
                  <td><span className={`status ${riskClass(a.status)}`}>{a.status}</span></td>
                  <td>
                    {a.status==="Active"?
                      <button className="small-action" onClick={()=>updateAlert(a.id,"Acknowledged")}>Acknowledge</button>:
                      a.status==="Acknowledged"?
                      <button className="small-action" onClick={()=>updateAlert(a.id,"Resolved")}>Resolve</button>:
                      <span className="muted">Closed</span>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {alerts.length===0&&<div className="empty-state">No alerts in this category.</div>}
        </div>
      </section>

      <div className="advisory-card">
        <ShieldCheck size={20}/>
        <div>
          <b>Official safety information</b>
          <p>Use verified government advisories for public safety decisions. This prototype does not issue official warnings.</p>
          <a href="https://ndma.gov.in/" target="_blank" rel="noreferrer">
            National Disaster Management Authority <ExternalLink size={13}/>
          </a>
        </div>
      </div>
    </>
  );
}



function Rainfall({state,setState}) {
  const [rainfallData, setRainfallData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [updated, setUpdated] = useState("");
  const [locationCount, setLocationCount] = useState(0);
  const [failedCount, setFailedCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function getRainfall() {
      setLoading(true);
      setError("");
      setRainfallData([]);
      setUpdated("");
      setLocationCount(0);
      setFailedCount(0);

      const selectedSites = sites.filter(
        site => state === "All NER" || site.state === state
      );

      try {
        const results = await Promise.allSettled(
          selectedSites.map(async site => {
            const response = await fetch(
              `https://landslide-weather-cache.sankarmdms15.workers.dev/weather?latitude=${site.lat}&longitude=${site.lng}`
            );

            if (!response.ok) {
              throw new Error(`Weather unavailable for ${site.name}`);
            }

            return {
              site: site.name,
              data: await response.json()
            };
          })
        );

        const successful = results
          .filter(result => result.status === "fulfilled")
          .map(result => result.value);

        const failed = results.length - successful.length;

        if (successful.length === 0) {
          throw new Error("Weather data could not be fetched for this region.");
        }

        const latestTime = successful[0].data.current.time;
        const currentTimestamp = new Date(latestTime).getTime();
        const hourlyTotals = {};

        successful.forEach(result => {
          const times = result.data.hourly.time;
          const precipitation = result.data.hourly.precipitation;

          times.forEach((time, index) => {
            const timestamp = new Date(time).getTime();
            const difference = currentTimestamp - timestamp;

            if (
              difference >= 0 &&
              difference <= 24 * 60 * 60 * 1000
            ) {
              if (!hourlyTotals[time]) {
                hourlyTotals[time] = {
                  total: 0,
                  count: 0
                };
              }

              hourlyTotals[time].total += precipitation[index];
              hourlyTotals[time].count += 1;
            }
          });
        });

        const chartData = Object.entries(hourlyTotals)
          .map(([time, values]) => ({
            time: new Date(time).toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
              timeZone: "Asia/Kolkata"
            }),
            rain: Number(
              (values.total / values.count).toFixed(2)
            ),
            timestamp: time
          }))
          .sort(
            (a, b) =>
              new Date(a.timestamp) - new Date(b.timestamp)
          );

        if (!cancelled) {
          setRainfallData(chartData);
          setLocationCount(successful.length);
          setFailedCount(failed);
          setUpdated(latestTime);
        }
      } catch (error) {
        if (!cancelled) {
          setError(error.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    getRainfall();

    return () => {
      cancelled = true;
    };
  }, [state]);

  const averageRainfall = rainfallData.length
    ? (
        rainfallData.reduce((total, item) => total + item.rain, 0) /
        rainfallData.length
      ).toFixed(2)
    : "0.00";

  const totalRainfall = rainfallData.reduce(
    (total, item) => total + item.rain,
    0
  );

  return (
    <>
      <SectionTitle
        eyebrow="LIVE WEATHER INTELLIGENCE"
        title="Rainfall analysis"
        desc="Regional precipitation data fetched from Open-Meteo weather models."
      />

      <div className="filter-line">
        <label>Region</label>
        <select
          value={state}
          onChange={e => setState(e.target.value)}
        >
          {states.map(s => <option key={s}>{s}</option>)}
        </select>
        <span>Live API · Hourly precipitation · mm</span>
      </div>

      {loading && (
        <div className="panel">
          Fetching rainfall data for monitoring locations...
        </div>
      )}

      {error && (
        <div className="notice">
          <AlertTriangle size={17}/>
          {error}
        </div>
      )}

      {!loading && !error && rainfallData.length > 0 && (
        <>
          <div className="stats-grid">
            <IconStat
              icon={CloudRain}
              label="Average hourly rainfall"
              value={`${averageRainfall} mm`}
              sub="Across available locations"
              color="blue"
            />
            <IconStat
              icon={Droplets}
              label="24-hour regional total"
              value={`${totalRainfall.toFixed(2)} mm`}
              sub="Sum of hourly regional averages"
              color="green"
            />
            <IconStat
              icon={MapPinned}
              label="Locations reporting"
              value={locationCount}
              sub="Successful weather requests"
              color="blue"
            />
            <IconStat
              icon={AlertTriangle}
              label="Unavailable locations"
              value={failedCount}
              sub="Failed weather requests"
              color="amber"
            />
          </div>

          <div className="two-col">
            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Regional hourly rainfall</h3>
                  <p>Average precipitation across available locations · mm</p>
                </div>
                <span className="tiny-tag">LIVE DATA</span>
              </div>

              <div className="chart tall">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={rainfallData}>
                    <defs>
                      <linearGradient
                        id="liveRainFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#16a6a4"
                          stopOpacity={.28}
                        />
                        <stop
                          offset="95%"
                          stopColor="#16a6a4"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis dataKey="time"/>
                    <YAxis/>
                    <Tooltip/>
                    <Area
                      type="monotone"
                      dataKey="rain"
                      name="Average rainfall"
                      stroke="#149d9c"
                      fill="url(#liveRainFill)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Rainfall interpretation</h3>
                  <p>Weather data information</p>
                </div>
              </div>

              <div className="info-stack">
                <div>
                  <Droplets/>
                  <b>Rainfall accumulation</b>
                  <p>
                    Hourly precipitation values help examine
                    recent rainfall patterns across the region.
                  </p>
                </div>

                <div>
                  <Clock3/>
                  <b>Latest weather update</b>
                  <p>
                    {new Date(updated).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                      timeZone: "Asia/Kolkata"
                    })}
                  </p>
                </div>

                <div>
                  <Info/>
                  <b>Data source and limitation</b>
                  <p>
                    Open-Meteo weather-model data. These are
                    model estimates, not direct rain-gauge readings
                    or official landslide warnings.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </>
      )}
    </>
  );
}

                


function Insights() {
  return (
    <>
      <SectionTitle
        eyebrow="AI / ML EXPLAINABILITY"
        title="Model insights"
        desc="A transparent view of the factors used in this experimental risk concept."
      />
      <div className="two-col">
        <section className="panel">
          <h3>Illustrative risk contributors</h3>
          <p className="muted">Conceptual feature importance — not measured model output.</p>
          {[["Recent rainfall",88],["Slope gradient",72],["Soil moisture",64],["Historical landslide reports",46],["Elevation / terrain",35]].map(([n,v])=>(
            <div className="feature" key={n}>
              <div><span>{n}</span><b>{v}%</b></div>
              <i><span style={{width:`${v}%`}}/></i>
            </div>
          ))}
        </section>

        <section className="panel">
          <h3>Model validation checklist</h3>
          <div className="check-row"><CheckCircle2/> Define a reliable ground-truth dataset</div>
          <div className="check-row"><CheckCircle2/> Use temporal and geographic train/test splits</div>
          <div className="check-row"><CheckCircle2/> Report precision, recall, F1 and false alarms</div>
          <div className="check-row"><CheckCircle2/> Calibrate probabilities before probability claims</div>
          <div className="check-row"><CheckCircle2/> Document model limitations and data gaps</div>
          <div className="notice">
            <AlertTriangle size={17}/>
            Do not interpret this prototype's risk categories as calibrated probabilities of a landslide event.
          </div>
        </section>
      </div>
    </>
  );
}

function Sources() {
  return (
    <>
      <SectionTitle
        eyebrow="DATA TRANSPARENCY"
        title="Data sources & freshness"
        desc="The current build uses clearly labeled sample values. Replace these with verified feeds before operational use."
      />
      <section className="panel table-panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Data layer</th><th>Example source</th>
                <th>Current prototype status</th><th>Integration note</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Rainfall","IMD / authorized weather feed","Simulated sample","Connect a permitted API or station feed"],
                ["Terrain / elevation","SRTM / Copernicus DEM","Reference concept","Document resolution and licensing"],
                ["Historical events","Official disaster records / research datasets","Sample records","Validate location and event dates"],
                ["Soil moisture","Satellite or ground sensor products","Modeled sample","Show spatial and temporal resolution"],
                ["Risk model","Project AI/ML pipeline","Illustrative UI values","Expose model version and validation"]
              ].map(r=>(
                <tr key={r[0]}>{r.map((v,i)=><td key={i}>{v}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <div className="notice wide-notice">
        <Info size={18}/>
        Never label a dataset “live” unless the connection is active and its latest successful timestamp is available.
      </div>
    </>
  );
}

function Reports({sites,alerts}) {
  return (
    <>
      <SectionTitle
        eyebrow="REPORTING"
        title="Monitoring reports"
        desc="A quick summary of this prototype's sample monitoring network."
      />
      <div className="stats-grid">
        <IconStat icon={MapPinned} label="Monitoring sites" value={sites.length} sub="Sample locations" color="blue"/>
        <IconStat icon={Bell} label="Total alerts" value={alerts.length} sub="Sample alert records" color="amber"/>
        <IconStat icon={AlertTriangle} label="High risk sites" value={sites.filter(s=>s.risk==="High").length} sub="Current sample labels" color="red"/>
        <IconStat icon={CheckCircle2} label="Resolved alerts" value={alerts.filter(a=>a.status==="Resolved").length} sub="In this session" color="green"/>
      </div>
      <section className="panel report-panel">
        <h3>Project demonstration notes</h3>
        <p>This page summarizes the static sample dataset bundled with the frontend. It is not a downloadable official situation report.</p>
        <button className="primary-button" onClick={()=>window.print()}>
          <FileText size={16}/> Print this summary
        </button>
      </section>
    </>
  );
}

function SettingsPage() {
  return (
    <>
      <SectionTitle
        eyebrow="PROJECT PREFERENCES"
        title="Settings"
        desc="Prototype configuration and project notes."
      />
      <section className="panel settings-panel">
        <h3>Environment</h3>
        <div className="setting-row">
          <div><b>Data mode</b><small>Sample / simulated values</small></div>
          <span className="demo-pill"><span/> DEMO</span>
        </div>
        <div className="setting-row">
          <div><b>Map provider</b><small>OpenStreetMap tiles</small></div>
          <span className="muted">Connected when online</span>
        </div>
        <div className="setting-row">
          <div><b>Notifications</b><small>Local UI preview only</small></div>
          <span className="muted">Not configured</span>
        </div>
      </section>
    </>
  );
}

export default App;
