import { motion } from "framer-motion";

function App() {
	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, ease: "easeOut" }}
				className="text-center"
			>
				<h1 className="text-4xl font-bold text-purple-400 mb-4">Terra Tarô</h1>
				<p className="text-gray-400">Preparando seu ambiente místico...</p>

				{/* Skeleton Screen (Diretriz B) */}
				<div className="mt-8 space-y-3">
					<div className="h-4 bg-gray-700 rounded w-3/4 mx-auto animate-pulse"></div>
					<div className="h-4 bg-gray-700 rounded w-1/2 mx-auto animate-pulse"></div>
				</div>
			</motion.div>
		</div>
	);
}

export default App;
