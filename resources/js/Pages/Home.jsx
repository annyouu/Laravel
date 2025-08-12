import React from 'react'; 
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-red-800 mb-4">
                Hello user
            </h1>
            <Link
                to="/todos"
                className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                Todoリストへいく
            </Link>
        </div>
    );
}

export default Home;