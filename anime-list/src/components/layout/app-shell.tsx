import Header from "./header-nav/header";

type AppShellProps = {
    children: React.ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
    return (
        <>
            <Header />
            <main className="max-w-7xl mx-auto w-full px-4 py-6">{children}</main>
        </>
    );
}
