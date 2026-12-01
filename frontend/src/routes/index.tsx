import {createFileRoute} from '@tanstack/react-router'
import Main from "#/components/Main.tsx";

export const Route = createFileRoute('/')({
    component: Welcome,
})

function Welcome() {
    return (
        <div>
            <Main/>
        </div>)
}
