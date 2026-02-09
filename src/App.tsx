import { SignedIn, SignedOut, SignInWithMetamaskButton, UserAvatar, UserButton, UserProfile, useUser } from '@clerk/clerk-react'
import './App.css'
import Header from './components/header'

function App() {
    const { isSignedIn, user, isLoaded } = useUser()

  // Handle loading state
  if (!isLoaded) return <div>Loading...</div>

  // Protect the page from unauthenticated users
  if (!isSignedIn) return <div>Sign in to view this page</div>

  const clerkUserComponents = [
    { title: "UserProfile", component: <UserProfile /> },
    { title: "UserButton", component: <UserButton /> },
    { title: "UserAvatar", component: <UserAvatar /> }
  ];

  console.log("User object:", user)

  return (
    <div>
      <Header />

      <main>
        <SignedIn>
          <h2>Hello, {user.fullName} </h2>
          {clerkUserComponents.map(({ title, component }, index) => (
            <div key={index}>
              <h2>{index + 1}. {title}</h2>
              {component}
            </div>
          ))}
        </SignedIn>
        <SignedOut>
          <p> Please sign in to continue </p>
        </SignedOut>

      </main>
    </div>
  )
}

export default App
