import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import api from '../api';

function SurveyStats() {
    const { id } = useParams();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`surveys/${id}/stats/`)
            .then(response => {
                setStats(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Ошибка при загрузке статистики:", error);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <h2>Загрузка статистики...</h2>;
    if (!stats) return <h2>Данные не найдены</h2>;

    return (
        <div>
            <h2>Статистика: {stats.title}</h2>
            <p>Всего прохождений: <strong>{stats.total_submissions}</strong></p>
            
            <div style={{ marginTop: '30px' }}>
                {stats.questions.map(q => (
                    <div key={q.id} style={{ marginBottom: '40px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
                        <h4 style={{ marginBottom: '20px' }}>{q.text}</h4>
                        
                        <div style={{ width: '100%', height: 300 }}>
                            <ResponsiveContainer>
                                <BarChart data={q.choices} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis allowDecimals={false} />
                                    <Tooltip />
                                    <Bar dataKey="votes" name="Голосов" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                ))}
            </div>

            <Link to="/">
                <button style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}>
                    Вернуться к списку
                </button>
            </Link>
        </div>
    );
}

export default SurveyStats;