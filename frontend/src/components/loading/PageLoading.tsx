import { Loader2 } from "lucide-react"

interface PageLoadingProps {
    message?: string;
}

export const PageLoading: React.FC<PageLoadingProps> = ({ message = "Loading..." }) => {
    return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="flex items-center space-x-2 text-slate-600">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span className="text-sm">{message}</span>
            </div>
        </div>
    )
}

export default PageLoading
