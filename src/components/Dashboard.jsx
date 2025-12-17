import { useState } from 'react'
import { 
  IoBusinessOutline, 
  IoConstructOutline, 
  IoPersonOutline, 
  IoPeopleOutline,
  IoWarningOutline, 
  IoGridOutline,
  IoNotificationsOutline,
  IoSettingsOutline,
  IoSearchOutline,
  IoAddOutline,
  IoCheckboxOutline,
  IoCalendarOutline,
  IoAlertCircleOutline,
  IoCheckmarkCircleOutline,
  IoStatsChartOutline
} from 'react-icons/io5'
import '../styles/Dashboard.css'
import Sidebar from './Sidebar'
import Agents from './Agents'
import Occupants from './Occupants'
import Buildings from './Buildings'
import Equipments from './Equipments'
import Incidents from './Incidents'

function Dashboard() {
  // Récupérer l'état du menu actif depuis localStorage ou utiliser 'dashboard' par défaut
  const [activeMenu, setActiveMenu] = useState(() => {
    return localStorage.getItem('activeMenu') || 'dashboard'
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [period, setPeriod] = useState('Mensuel') // Journalier, Hebdomadaire, Mensuel, Semestriel, Annuel

  // Callback pour réinitialiser certains états quand on change de menu
  const handleMenuChange = (menuId) => {
    setSearchQuery('')
  }

  const statsData = [
    { 
      title: 'Incidents', 
      count: 35, 
      description: 'Voici tous les incidents de tous les bâtiments',
      icon: IoWarningOutline,
      bgColor: '#ff4757'
    },
    { 
      title: 'Agents', 
      count: 26, 
      description: 'Voici tous les Agents de tous les bâtiments',
      icon: IoPeopleOutline,
      bgColor: '#3b82f6'
    },
    { 
      title: 'Occupants', 
      count: 35, 
      description: 'Voici tous les Occupants de tous les bâtiments',
      icon: IoPersonOutline,
      bgColor: '#10b981'
    },
    { 
      title: 'Equipements', 
      count: 35, 
      description: 'Voici tous les équipements de tous les bâtiments',
      icon: IoConstructOutline,
      bgColor: '#1f2937'
    }
  ]

  const topDefectiveRooms = [
    { code: 'CU101', building: 'Cité U', floor: 'RDC', defects: 5 },
    { code: 'CU205', building: 'Cité U', floor: '2ème', defects: 4 },
    { code: 'BP102', building: 'Bât. Pères', floor: '1er', defects: 3 },
    { code: 'BA304', building: 'Bâtiment A', floor: '3ème', defects: 3 },
    { code: 'BB201', building: 'Bâtiment B', floor: '2ème', defects: 2 },
  ]

  const roomsWithoutIncidents = [
    { code: 'CU301', building: 'Cité U', floor: '3ème' },
    { code: 'CU302', building: 'Cité U', floor: '3ème' },
    { code: 'BP201', building: 'Bât. Pères', floor: '2ème' },
    { code: 'BA101', building: 'Bâtiment A', floor: 'RDC' },
    { code: 'BB105', building: 'Bâtiment B', floor: '1er' },
  ]

  const equipmentStatsByBuilding = [
    { building: 'Bâtiment A', total: 120, active: 110, defective: 10 },
    { building: 'Bâtiment B', total: 85, active: 80, defective: 5 },
    { building: 'Cité U', total: 210, active: 190, defective: 20 },
    { building: 'Bât. Pères', total: 65, active: 60, defective: 5 },
  ]


  const recentActivity = [
    {
      id: 1,
      icon: IoAddOutline,
      iconBg: '#fee2e2',
      iconColor: '#dc2626',
      text: "Nouvel incident #123 créé pour 'Serveur Principal'",
      time: 'il y a 2m'
    },
    {
      id: 2,
      icon: IoConstructOutline,
      iconBg: '#fef3c7',
      iconColor: '#92400e',
      text: "Le statut de l’incident #121 est passé à 'En cours'",
      time: 'il y a 15m'
    },
    {
      id: 3,
      icon: IoCheckboxOutline,
      iconBg: '#dcfce7',
      iconColor: '#166534',
      text: "L’incident #119 a été résolu",
      time: 'il y a 1h'
    },
    {
      id: 4,
      icon: IoPersonOutline,
      iconBg: '#dbeafe',
      iconColor: '#1d4ed8',
      text: "Un nouvel utilisateur 'Alice Martin' a été ajouté",
      time: 'il y a 3h'
    }
  ]

  const pageTitle = 
    activeMenu === 'batiment' 
      ? 'Bâtiment'
      : activeMenu === 'equipement'
      ? 'Equipement'
      : activeMenu === 'occupant'
      ? 'Occupant'
      : activeMenu === 'agent'
      ? 'Agent'
      : activeMenu === 'incident'
      ? 'Incident'
      : 'Tableau de Bord'


  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <Sidebar 
        activeMenu={activeMenu} 
        setActiveMenu={setActiveMenu} 
        onMenuChange={handleMenuChange}
      />

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="dashboard-header">
          <div className="header-left">
            <h1 className="dashboard-title">{pageTitle}</h1>
            {activeMenu === 'dashboard' && (
              <div className="header-search">
                <IoSearchOutline className="header-search-icon" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher un incident, un équipement..."
                  aria-label="Recherche globale"
                />
              </div>
            )}
          </div>
          <div className="header-actions">
            <span className="user-name">Paul BABODO</span>
            <button className="header-icon-btn">
              <IoPersonOutline />
            </button>
            <button className="header-icon-btn">
              <IoNotificationsOutline />
            </button>
            <button className="header-icon-btn">
              <IoSettingsOutline />
            </button>
          </div>
        </header>

        {/* Contenu Tableau de Bord */}
        {activeMenu === 'dashboard' && (
          <>
            <div className="stats-grid">
              {statsData.map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <div key={index} className="stat-card">
                    <div className="stat-icon" style={{ backgroundColor: stat.bgColor }}>
                      <IconComponent />
                    </div>
                    <h3 className="stat-title">{stat.title}</h3>
                    <div className="stat-count">{stat.count}</div>
                    <div className="stat-divider"></div>
                    <p className="stat-description">{stat.description}</p>
                  </div>
                )
              })}
            </div>

            <div className="incident-status-row">
              <div className="incident-status-card">
                <h3 className="incident-status-title">Status des Incidents</h3>
                <div className="incident-status-chart">
                  <div className="incident-status-bars">
                    <div className="incident-status-bar">
                      <div className="incident-status-bar-fill bar-nouveau"></div>
                      <span className="incident-status-label">Nouveau</span>
                    </div>
                    <div className="incident-status-bar">
                      <div className="incident-status-bar-fill bar-en-cours"></div>
                      <span className="incident-status-label">En cours</span>
                    </div>
                    <div className="incident-status-bar">
                      <div className="incident-status-bar-fill bar-resolu"></div>
                      <span className="incident-status-label">Résolu</span>
                    </div>
                    <div className="incident-status-bar">
                      <div className="incident-status-bar-fill bar-ferme"></div>
                      <span className="incident-status-label">Fermé</span>
                    </div>
                  </div>
                </div>
              </div>

              <aside className="quick-actions-card">
                <h3 className="quick-actions-title">Accès Rapide</h3>
                <div className="quick-actions-list">
                  <button type="button" className="quick-action-item">
                    <span className="quick-action-icon-wrap">
                      <IoPersonOutline className="quick-action-icon" />
                    </span>
                    <span className="quick-action-label">Créer un Occupant</span>
                  </button>

                  <button type="button" className="quick-action-item">
                    <span className="quick-action-icon-wrap">
                      <IoPeopleOutline className="quick-action-icon" />
                    </span>
                    <span className="quick-action-label">Créer un Agent</span>
                  </button>

                  <button type="button" className="quick-action-item">
                    <span className="quick-action-icon-wrap">
                      <IoConstructOutline className="quick-action-icon" />
                    </span>
                    <span className="quick-action-label">Ajouter un Équipement</span>
                  </button>

                  <button type="button" className="quick-action-item">
                    <span className="quick-action-icon-wrap">
                      <IoGridOutline className="quick-action-icon" />
                    </span>
                    <span className="quick-action-label">Voir les Rapports</span>
                  </button>
                </div>
              </aside>
            </div>

            <div className="charts-row">
              {/* Bar Chart - Incidents par Bâtiment */}
              <div className="chart-card">
                <div className="chart-header">
                  <h3 className="chart-title">Incidents par Batiment</h3>
                  <div className="period-selector">
                    <IoCalendarOutline />
                    <select value={period} onChange={(e) => setPeriod(e.target.value)}>
                      <option value="Journalier">Journalier</option>
                      <option value="Hebdomadaire">Hebdomadaire</option>
                      <option value="Mensuel">Mensuel</option>
                      <option value="Semestriel">Semestriel</option>
                      <option value="Annuel">Annuel</option>
                    </select>
                  </div>
                </div>
                <div className="bar-chart">
                  <div className="chart-y-axis">
                    <span>60</span>
                    <span>50</span>
                    <span>40</span>
                    <span>30</span>
                    <span>20</span>
                    <span>10</span>
                  </div>
                  <div className="chart-bars">
                    <div className="chart-grid-lines">
                      <div className="grid-line"></div>
                      <div className="grid-line"></div>
                      <div className="grid-line"></div>
                      <div className="grid-line"></div>
                      <div className="grid-line"></div>
                      <div className="grid-line"></div>
                    </div>
                    <div className="bar-group">
                      <div className="bar" style={{ height: '83%' }}></div>
                      <span className="bar-label">Batiment A</span>
                    </div>
                    <div className="bar-group">
                      <div className="bar" style={{ height: '50%' }}></div>
                      <span className="bar-label">Batiment B</span>
                    </div>
                    <div className="bar-group">
                      <div className="bar" style={{ height: '17%' }}></div>
                      <span className="bar-label">Batiment C</span>
                    </div>
                    <div className="bar-group">
                      <div className="bar" style={{ height: '40%' }}></div>
                      <span className="bar-label">Cité U</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Line Chart - Évolution temporelle */}
              <div className="chart-card">
                <div className="chart-header">
                  <h3 className="chart-title">Incidents par Période</h3>
                  <div className="period-selector">
                    <IoCalendarOutline />
                    <select value={period} onChange={(e) => setPeriod(e.target.value)}>
                      <option value="Journalier">Journalier</option>
                      <option value="Hebdomadaire">Hebdomadaire</option>
                      <option value="Mensuel">Mensuel</option>
                      <option value="Semestriel">Semestriel</option>
                      <option value="Annuel">Annuel</option>
                    </select>
                  </div>
                </div>
                <div className="line-chart">
                  <div className="chart-y-axis">
                    <span>300</span>
                    <span>250</span>
                    <span>200</span>
                    <span>150</span>
                    <span>100</span>
                    <span>50</span>
                  </div>
                  <div className="chart-dots-container">
                    <div className="chart-grid-lines">
                      <div className="grid-line"></div>
                      <div className="grid-line"></div>
                      <div className="grid-line"></div>
                      <div className="grid-line"></div>
                      <div className="grid-line"></div>
                      <div className="grid-line"></div>
                    </div>
                    <svg className="dots-svg" viewBox="0 0 600 200">
                      <circle cx="50" cy="150" r="4" fill="#2563eb" />
                      <circle cx="100" cy="180" r="4" fill="#2563eb" />
                      <circle cx="150" cy="120" r="4" fill="#2563eb" />
                      <circle cx="200" cy="140" r="4" fill="#2563eb" />
                      <circle cx="250" cy="100" r="4" fill="#2563eb" />
                      <circle cx="300" cy="20" r="4" fill="#2563eb" />
                      <circle cx="350" cy="100" r="4" fill="#2563eb" />
                      <circle cx="400" cy="90" r="4" fill="#2563eb" />
                      <circle cx="450" cy="120" r="4" fill="#2563eb" />
                      <circle cx="500" cy="110" r="4" fill="#2563eb" />
                      <circle cx="550" cy="140" r="4" fill="#2563eb" />
                    </svg>
                    <div className="chart-x-labels">
                      <span>P-10</span>
                      <span>P-9</span>
                      <span>P-8</span>
                      <span>P-7</span>
                      <span>P-6</span>
                      <span>P-5</span>
                      <span>P-4</span>
                      <span>P-3</span>
                      <span>P-2</span>
                      <span>P-1</span>
                      <span>Actuel</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="stats-advanced-row">
               {/* Top Chambres Défectueuses */}
              <div className="advanced-stat-card">
                <div className="card-header-flex">
                  <h3 className="card-title-small">Top Chambres Défectueuses</h3>
                  <div className="badge-period">{period}</div>
                </div>
                <div className="list-compact">
                  {topDefectiveRooms.map((room, idx) => (
                    <div key={idx} className="list-item-row">
                      <div className="list-item-icon bg-red-100 text-red-600">
                        <IoAlertCircleOutline />
                      </div>
                      <div className="list-item-details">
                        <span className="list-item-title">{room.code}</span>
                        <span className="list-item-subtitle">{room.building} - {room.floor}</span>
                      </div>
                      <div className="list-item-value text-red-600">
                        {room.defects}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chambres sans incident */}
              <div className="advanced-stat-card">
                <div className="card-header-flex">
                  <h3 className="card-title-small">Chambres Sans Incident</h3>
                  <div className="badge-period">{period}</div>
                </div>
                <div className="list-compact">
                  {roomsWithoutIncidents.map((room, idx) => (
                    <div key={idx} className="list-item-row">
                      <div className="list-item-icon bg-green-100 text-green-600">
                        <IoCheckmarkCircleOutline />
                      </div>
                      <div className="list-item-details">
                        <span className="list-item-title">{room.code}</span>
                        <span className="list-item-subtitle">{room.building} - {room.floor}</span>
                      </div>
                      <div className="list-item-value text-green-600">
                        OK
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Équipements par Bâtiment */}
              <div className="advanced-stat-card">
                <div className="card-header-flex">
                  <h3 className="card-title-small">Équipements par Bâtiment</h3>
                  <div className="badge-period text-gray-500"><IoStatsChartOutline /></div>
                </div>
                <div className="equipment-stats-list">
                  {equipmentStatsByBuilding.map((stat, idx) => (
                    <div key={idx} className="equipment-stat-item">
                      <div className="equipment-stat-header">
                        <span className="equipment-stat-building">{stat.building}</span>
                        <span className="equipment-stat-total">{stat.total} Total</span>
                      </div>
                      <div className="progress-bar-container">
                        <div 
                          className="progress-bar-fill bg-green-500" 
                          style={{ width: `${(stat.active / stat.total) * 100}%` }}
                          title={`Actifs: ${stat.active}`}
                        ></div>
                        <div 
                          className="progress-bar-fill bg-red-500" 
                          style={{ width: `${(stat.defective / stat.total) * 100}%` }}
                          title={`Défectueux: ${stat.defective}`}
                        ></div>
                      </div>
                      <div className="equipment-stat-legend">
                        <span className="text-green-600">{stat.active} Actifs</span>
                        <span className="text-red-600">{stat.defective} Défaut</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bottom-row">
              <div className="incidents-card">
                <h3 className="chart-title">Activité Récente</h3>
                <div className="incidents-list">
                  {recentActivity.map((item, index) => {
                    const Icon = item.icon
                    const isLast = index === recentActivity.length - 1
                    return (
                      <div
                        key={item.id}
                        className={`incident-item ${isLast ? 'incident-item-last' : ''}`}
                      >
                        <div className="incident-timeline">
                          <div
                            className="incident-timeline-icon"
                            style={{ backgroundColor: item.iconBg, color: item.iconColor }}
                          >
                            <Icon />
                          </div>
                        </div>
                        <div className="incident-info">
                          <p className="incident-text">{item.text}</p>
                        </div>
                        <div className="incident-time">{item.time}</div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Contenu Bâtiment */}
        {activeMenu === 'batiment' && (
          <Buildings searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        )}

        {/* Contenu Équipement */}
        {activeMenu === 'equipement' && (
          <Equipments searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        )}

        {/* Contenu Occupant */}
        {activeMenu === 'occupant' && (
          <Occupants searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        )}

        {/* Contenu Agent */}
        {activeMenu === 'agent' && (
          <Agents searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        )}

        {/* Contenu Incident */}
        {activeMenu === 'incident' && (
          <Incidents searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        )}




      </main>
    </div>
  )
}

export default Dashboard

