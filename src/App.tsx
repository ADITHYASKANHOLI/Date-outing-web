import { AppProvider, useApp } from './context/AppContext'
import TopBar from './components/TopBar'
import HomeScreen from './components/screens/HomeScreen'
import MusicScreen from './components/screens/MusicScreen'
import MoodScreen from './components/screens/MoodScreen'
import InviteScreen from './components/screens/InviteScreen'
import NoScreen from './components/screens/NoScreen'
import YesScreen from './components/screens/YesScreen'
import RestaurantsScreen from './components/screens/RestaurantsScreen'
import ChoiceScreen from './components/screens/ChoiceScreen'
import DateTimeScreen from './components/screens/DateTimeScreen'
import SummaryScreen from './components/screens/SummaryScreen'
import ConfirmationScreen from './components/screens/ConfirmationScreen'

function ScreenRouter() {
  const { step } = useApp()

  switch (step) {
    case 'home':         return <HomeScreen />
    case 'music':        return <MusicScreen />
    case 'mood':         return <MoodScreen />
    case 'invite':       return <InviteScreen />
    case 'no':           return <NoScreen />
    case 'yes':          return <YesScreen />
    case 'restaurants':  return <RestaurantsScreen />
    case 'choice':       return <ChoiceScreen />
    case 'datetime':     return <DateTimeScreen />
    case 'summary':      return <SummaryScreen />
    case 'confirmation': return <ConfirmationScreen />
    default:             return <HomeScreen />
  }
}

export default function App() {
  return (
    <AppProvider>
      <div style={{
        minHeight: '100dvh',
        width: '100%',
        maxWidth: 480,
        margin: '0 auto',
        position: 'relative',
        boxShadow: '0 0 80px rgba(130,81,82,0.06)',
      }}>
        <TopBar />
        <div style={{ paddingTop: 56 }}>
          <ScreenRouter />
        </div>
      </div>
    </AppProvider>
  )
}
