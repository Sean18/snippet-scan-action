import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UserProfile = () => {
    const [user, setUser] = useState(null);
    const [statistics, setStatistics] = useState(null);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const token = localStorage.getItem('token');
                const userResponse = await axios.get('/api/user', {
                    headers: { Authorization: token }
                });
                setUser(userResponse.data.user);

                const statsResponse = await axios.get(`/api/stats/${userResponse.data.user.id}`, {
                    headers: { Authorization: token }
                });
                setStatistics(statsResponse.data.statistics);
            } catch (error) {
                alert('Error fetching user data');
            }
        };

        fetchUserData();
    }, []);

    if (!user || !statistics) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h2>User Profile</h2>
            <p>Username: {user.username}</p>
            <p>Email: {user.email}</p>
            <h3>Game Statistics</h3>
            <p>Games Won: {statistics.games_won}</p>
            <p>Games Lost: {statistics.games_lost}</p>
        </div>
    );
};

export default UserProfile;