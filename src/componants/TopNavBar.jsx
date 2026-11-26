import { FaPenNib } from "react-icons/fa6";

export function TopNabBar() {
    return (
        <>  
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <span className="text-2xl text-blue-600"><FaPenNib /></span>
                        <h1 className="text-xl font-bold tracking-tight text-gray-900">
                            TanStack<span className="text-blue-600">.crud</span>
                        </h1>
                    </div>
                    <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full font-medium">

                    </span>
                </div>
        </header>
        </>
    );
}