import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  IoPersonOutline,
  IoLockClosedOutline,
  IoEyeOffOutline,
  IoEyeOutline
} from 'react-icons/io5'
import '../styles/Login.css'
import loginHero from '../assets/login-hero.png'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setErrorMessage('')
    // Simulation de connexion - accepter n'importe quels identifiants pour l'instant
    // TODO: Implémenter la vraie logique d'authentification avec le backend
    console.log('Connexion:', { username, password })
    
    // Stocker l'état de connexion dans localStorage
    localStorage.setItem('isAuthenticated', 'true')
    localStorage.setItem('username', username)
    
    // Redirection vers le dashboard après connexion
    navigate('/dashboard')
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <section className="login-left">
          <div className="login-content">
            <div className="brand-header">
              <div className="brand-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2 2 7v10l10 5 10-5V7zM11 15.5V13h2v2.5zm0-4.5V6h2v5z" />
                </svg>
              </div>
              <span className="brand-name">IUSJC Infrastructure</span>
            </div>

            <div className="brand-title">
              <h1>
                Gestion de Maintenance
                <br />
                des Infrastructures
              </h1>
              <p className="brand-subtitle">
                Votre plateforme de gestion centralisée.
              </p>
            </div>

            <div className="form-section">
              <h2 className="form-title">Connexion Administrateur</h2>

              <form
                onSubmit={handleSubmit}
                className="login-form"
                autoComplete="off"
              >
                <label className="input-group">
                  <span className="input-label">Pseudo</span>
                  <div className="input-wrapper">
                    <IoPersonOutline className="input-icon left-icon" />
                    <input
                      type="text"
                      id="username"
                      name="login-username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Entrez votre nom d'utilisateur"
                      autoComplete="off"
                      required
                    />
                  </div>
                </label>

                <label className="input-group">
                  <span className="input-label">Mot de passe</span>
                  <div className="input-wrapper">
                    <IoLockClosedOutline className="input-icon left-icon" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      name="login-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Entrez votre mot de passe"
                      autoComplete="new-password"
                      required
                    />
                    <button
                      type="button"
                      className="toggle-password"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                    >
                      {showPassword ? (
                        <IoEyeOffOutline />
                      ) : (
                        <IoEyeOutline />
                      )}
                    </button>
                  </div>
                </label>

                {errorMessage && (
                  <div className="form-error">
                    <span className="error-icon">⚠</span>
                    <p>{errorMessage}</p>
                  </div>
                )}

                <button type="submit" className="primary-button">
                  Se connecter
                </button>
                
                <a href="#" className="link-button">
                  Mot de passe oublié ?
                </a>
              </form>
            </div>
          </div>
        </section>

        <section className="login-right" aria-label="Illustration d'un bâtiment moderne">
          <img src={loginHero} alt="Bâtiment moderne IUSJC" />
        </section>
      </div>
    </div>
  )
}

export default Login

