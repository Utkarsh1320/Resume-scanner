import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";

const Dashboardheader = () => {
    return (
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
                <h1 className="text-3xl font-bold text-slate-800 mb-2">Dashboard</h1>
                <p className="text-slate-600">Manage your resumes and track optimization progress</p>
            </div>

            <Link to="/upload">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md hover-lift">
                    <Plus className="h-4 w-4 mr-2" />
                    Upload Resume
                </Button>
            </Link>
        </div>
    );
};

export default Dashboardheader
