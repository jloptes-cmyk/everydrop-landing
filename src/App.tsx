import { Switch, Route } from 'wouter'
import Home from './pages/Home'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'

export default function App() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/privacy" component={PrivacyPolicy} />
      <Route path="/terms" component={TermsOfService} />
      <Route>
        <div style={{ fontFamily: 'Inter, system-ui, sans-serif', textAlign: 'center', padding: '80px 24px', color: '#342c30' }}>
          <h1 style={{ fontSize: 48, fontWeight: 800 }}>404</h1>
          <p style={{ color: '#88777e', marginTop: 12 }}>Page not found.</p>
          <a href="/" style={{ color: '#ef8fab', marginTop: 24, display: 'inline-block' }}>← Back home</a>
        </div>
      </Route>
    </Switch>
  )
}
