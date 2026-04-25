import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

function SurveyList() {
    const [surveys, setSurveys] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('surveys/')
            .then(response => {
                setSurveys(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Ошибка при загрузке:", error);
                setLoading(false);
            });
    }, []);

    if (loading) return <h2>Загрузка опросов...</h2>;

    return (
        <div>
            <h2>Доступные опросы</h2>
            {surveys.length === 0 ? (
                <p>Опросов пока нет. Создайте их в Django Admin!</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {surveys.map(survey => (
                        <div key={survey.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
                            <h3>{survey.title}</h3>
                            <p>{survey.description}</p>
                            <Link to={`/survey/${survey.id}`}>
                                <button style={{ padding: '8px 16px', cursor: 'pointer' }}>
                                    Пройти опрос
                                </button>
                            </Link>
                            <Link to={`/survey/${survey.id}/stats`}>
                                <button style={{ padding: '8px 16px', cursor: 'pointer', marginLeft: '10px', background: 'blue', border: '1px solid #ccc' }}>
                                    Статистика
                                </button>
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SurveyList;