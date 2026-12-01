import {Link} from "@tanstack/react-router";
import {Button} from "#/components/shared/ui/Button.tsx";
import {LogOut} from "lucide-react"

const NAV_LINK_CLASS =
    "rounded-md px-2.5 py-1 text-xs font-medium text-surface-header-muted transition-colors hover:text-surface-header-foreground";
const NAV_LINK_ACTIVE_CLASS = "bg-surface-header-border text-surface-header-foreground";

interface BrandHeaderProps {
    userEmail: string | null
    showSignInLink: boolean
}

function BrandHeader({userEmail, showSignInLink}: BrandHeaderProps) {

    function handleSignOut() {

    }

    return (
        <header className="border-b border-surface-header-border bg-surface-header text-surface-header-foreground">
            <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
                <Link to={"/jobs"} className="flex items-center gap-1.5">
                    <span>
                        <img
                            src={"src/assets/emblem.png"}
                            alt={"Jobscout logo"}
                            className={"h-16 w-16 object-contain"}/>
                    </span>
                    <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight">
                        Job Scout
                    </span>
                </Link>
                <nav className="hidden items-center gap-1 sm:flex" aria-label="Main">
                    {!userEmail && (
                        <Link
                            to="/login"
                            className={NAV_LINK_CLASS}
                            activeProps={{className: NAV_LINK_ACTIVE_CLASS}}
                        >
                            Log in
                        </Link>
                    )}
                    {userEmail && (
                        <Link
                            to="/profile"
                            className={NAV_LINK_CLASS}
                            activeProps={{className: NAV_LINK_ACTIVE_CLASS}}
                        >
                            User Profile
                        </Link>
                    )}
                </nav>
                <div className="flex items-center gap-3">
                    {userEmail ? (
                        <>
                            <span className="hidden text-xs text-surface-header-muted sm:inline">{userEmail}</span>
                            <Button
                                type="button"
                                variant="header-ghost"
                                size="sm"
                                onClick={() => void handleSignOut()}
                            >
                                <LogOut className="size-3.5"/>
                                Sign out
                            </Button>
                        </>
                    ) : showSignInLink ? (
                        <Button asChild variant="header-ghost" size="sm">
                            <Link to="/login">Sign in</Link>
                        </Button>
                    ) : null}
                </div>
            </div>
        </header>)
}

export default BrandHeader