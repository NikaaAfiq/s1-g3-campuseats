import { Suspense } from 'react'
import { Loading } from './Status.jsx'
import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import ReloadPrompt from './ReloadPrompt.jsx'
import OfflineBanner from './OfflineBanner.jsx'

// Layout wraps every page. <Outlet /> is where the matched child route renders.
function Layout() {
  return (
    <>
      <Header />
      <OfflineBanner />
      <main className="container">
        <Suspense fallback = {<Loading/>}>
           <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ReloadPrompt />
    </>
  )
}

export default Layout
