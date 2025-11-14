import { SignedIn, SignedOut, UserButton, SignIn } from "@clerk/clerk-react";

function App() {
  return (
    <header>
      <SignedOut>
        <SignIn />
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
    </header>
  );
}

export default App;
