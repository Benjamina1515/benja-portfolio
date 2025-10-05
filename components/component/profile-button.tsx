"use client"
import Link from "next/link";
import { Button } from "../ui/button";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ProfileButton() {
  const {theme, setTheme} = useTheme()
  const toggleTheme = () => {
    setTheme( theme === "dark" ? "light" : "dark");
    console.log(theme)
  }
  return (
    <div className="flex space-x-2">
      <Button 
        variant={'ghost'}
        size={'icon'}
        onClick={toggleTheme}
        className="relative"
      >
        <Moon className="w-8 h-8 scale-100 dark:scale-0 absolute"/>
        <Sun className="w-8 h-8 scale-0 dark:scale-100 absolute"/>
      </Button>
      <Link href="/register">
        <Button>Sign Up</Button>
      </Link>
      <Link href="/login">
        <Button>
          Sign In
        </Button>
      </Link>
    </div>
  )
}
