"use client"
import { UserButton } from "@stackframe/stack";

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4">
      <h1>My App</h1>
      <UserButton 
        showUserInfo={true}
        colorModeToggle={() => {
          // toggle theme function
        }}
      />
    </header>
  );
}