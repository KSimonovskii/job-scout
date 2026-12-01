import BrandHeader from "#/components/BrandHeader.tsx";
import {Button} from "#/components/shared/ui/Button.tsx";
import {Link} from "@tanstack/react-router";
import {ArrowRight} from "lucide-react";
import {User} from "#/features/user/User.ts";
import AuthPanel from "#/features/auth/components/AuthPanel.tsx";

function Main() {

    const ready = true;
    const user = new User("ksimonovskii", "Kirill S.", "ksimonovskii@gmail.com");

    return (
        <>
            <div className="flex min-h-screen flex-col bg-background">
                <BrandHeader userEmail={"ksimonovskii@gmail.com"} showSignInLink={true}/>
            <div className="flex min-h-screen flex-col bg-background">
                <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-10 sm:px-6">
                    <div className="grid w-full items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                        <section className="space-y-4">
                            <p className="inline-flex items-center gap-2 rounded-sm border border-signal-yellow bg-signal-yellow-soft px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-signal-yellow-foreground">
                                Live Database Directory
                            </p>
                            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                                Watch every role and position in one table.
                            </h1>
                            <p className="max-w-xl text-base text-muted-foreground">
                                Narrow positions by keyword, department, level, location, employment type, and
                                openings status with instant criteria filters.
                            </p>
                        </section>
                        <section className="flex justify-center lg:justify-end">
                            {ready && user ? (
                                <div className="w-full max-w-md overflow-hidden rounded-lg border border-border bg-card shadow-sm">
                                    <div className="h-1.5 w-full bg-gradient-to-r from-signal-yellow via-signal-orange to-signal-orange" />
                                    <div className="space-y-4 p-6 sm:p-7">
                                        <h2 className="text-xl font-semibold text-foreground">You are signed in</h2>
                                        <p className="text-sm text-muted-foreground">
                                            Signed in as <span className="font-medium text-foreground">{user.email}</span>.
                                        </p>
                                        <Button asChild className="h-10 w-full">
                                            <Link to="/jobs">
                                                Get started
                                                <ArrowRight className="size-4" />
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <AuthPanel/>
                            )}
                        </section>
                    </div>
                </main>
            </div>
            </div>
        </>
    )
}

export default Main