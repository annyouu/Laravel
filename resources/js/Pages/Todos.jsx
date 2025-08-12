import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Todos = () => {
    const [todos, setTodos] = useState([]);
    const navigate = useNavigate();

    // モックデータ
    useEffect(() => {
        setTodos([
            { id: 1, title: 'ReactとLaravel連携勉強', completed: false },
            { id: 2, title: 'Todoアプリ作成', completed: true },
          ]);
    }, []);

    return (
        <div className="p-4 max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-4">
                Todoリスト
            </h1>
            <ul>
                {todos.map(todo => (
                    <li key={todo.id} className={todo.completed ? 'line-through text-gray-500' : ''}>
                        {todo.title}
                    </li>
                ))}
            </ul>

            <button
                onClick={() => navigate('/')}
                className="mt-7 ml-10 px-5 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                戻る
            </button>
        </div>
    );
}

export default Todos;

