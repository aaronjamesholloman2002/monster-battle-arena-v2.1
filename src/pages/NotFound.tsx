import { Link } from "react-router-dom";

export function NotFound() {
	return (
		<div className='flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-6'>
			<h1 className='text-6xl font-bold text-red-500'>404</h1>
			<p className='mt-4 text-xl text-gray-300'>
				Oops! The page you're looking for doesn't exist.
			</p>
			<Link
				to='/main-menu'
				className='mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold transition-colors'>
				Return Home
			</Link>
		</div>
	);
}
