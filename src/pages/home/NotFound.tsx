import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-cafecream-50 text-center p-4">
            <h1 className="text-6xl font-serif text-cafegreen-900 mb-4">404</h1>
            <h2 className="text-2xl font-bold mb-4">Page Not Found</h2>
            <p className="text-gray-600 mb-8 max-w-md">
                We couldn't find the page you were looking for.
                It might have been moved, or you may have typed the address incorrectly.
            </p>
            <Link to="/">
                <Button variant="cafe" size="lg">Return to Home</Button>
            </Link>
        </div>
    );
};

export default NotFound;
