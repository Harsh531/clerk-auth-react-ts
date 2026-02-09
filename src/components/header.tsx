import { SignedIn, SignedOut, SignInButton, SignOutButton, SignUpButton } from '@clerk/clerk-react'

export default function Header() {
  return (
    <div>
        <SignedIn>
            <SignOutButton />
        </SignedIn>
        <SignedOut>
            <SignInButton />
            <SignUpButton />
        </SignedOut>
        
    </div>
  )
}
