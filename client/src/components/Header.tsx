import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChefHat, Search, Home, BookMarked } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <Link href="/">
          <a className="flex items-center gap-2 font-serif text-xl font-semibold hover-elevate px-2 py-1 rounded-md" data-testid="link-home">
            <ChefHat className="h-6 w-6 text-primary" />
            <span className="hidden sm:inline">Smart Recipe</span>
          </a>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <Link href="/">
            <a data-testid="link-discover">
              <Button variant="ghost">
                <Home className="h-4 w-4 mr-2" />
                Discover
              </Button>
            </a>
          </Link>
          <Link href="/saved">
            <a data-testid="link-saved">
              <Button variant="ghost">
                <BookMarked className="h-4 w-4 mr-2" />
                Saved Recipes
              </Button>
            </a>
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" data-testid="button-search">
            <Search className="h-5 w-5" />
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
