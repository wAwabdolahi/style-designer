import { Outlet } from "react-router";
import { NavBar } from "./NavBar/NavBar";
import { Footer } from "./Footer/Footer";
import { BottomNav } from "./BottomNav/BottomNav";

export function Layout() {
    return (
        <div className="pb-16 md:pb-0">
            <NavBar />
            <Outlet />
            <Footer />
            <BottomNav />
        </div>
    );
}